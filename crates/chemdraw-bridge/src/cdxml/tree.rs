//! CDXML Lightweight XML DOM Tree Parser

#[derive(Debug, Clone)]
pub struct XmlNode<'a> {
    pub tag: &'a str,
    pub attrs: Vec<(&'a str, &'a str)>,
    pub text: String,
    pub children: Vec<XmlNode<'a>>,
}

impl<'a> XmlNode<'a> {
    pub fn attr(&self, key: &str) -> Option<&'a str> {
        self.attrs.iter().find(|(k, _)| *k == key).map(|(_, v)| *v)
    }

    pub fn collect_all_text(&self) -> String {
        let mut s = String::new();
        self.collect_text_into(&mut s);
        s
    }

    pub fn collect_text_into(&self, acc: &mut String) {
        if !self.text.is_empty() {
            acc.push_str(&self.text);
        }
        for child in &self.children {
            child.collect_text_into(acc);
        }
    }
}

pub fn find_descendant<'a, 'b>(node: &'b XmlNode<'a>, target_tag: &str) -> Option<&'b XmlNode<'a>> {
    if node.tag == target_tag {
        return Some(node);
    }
    for child in &node.children {
        if let Some(found) = find_descendant(child, target_tag) {
            return Some(found);
        }
    }
    None
}

pub fn parse_xml_to_tree<'a>(xml: &'a str) -> Result<XmlNode<'a>, String> {
    let root = XmlNode {
        tag: "root",
        attrs: Vec::new(),
        text: String::new(),
        children: Vec::new(),
    };
    let mut stack: Vec<XmlNode<'a>> = vec![root];

    let bytes = xml.as_bytes();
    let len = bytes.len();
    let mut pos = 0;

    while pos < len {
        let next_lt = match bytes[pos..].iter().position(|&b| b == b'<') {
            Some(idx) => pos + idx,
            None => {
                let trailing = &xml[pos..];
                if !trailing.trim().is_empty() {
                    if let Some(top) = stack.last_mut() {
                        unescape_xml_into(trailing, &mut top.text);
                    }
                }
                break;
            }
        };

        if next_lt > pos {
            let text_segment = &xml[pos..next_lt];
            let keep_ws = stack.last().is_some_and(|top| top.tag == "s");
            if keep_ws || !text_segment.trim().is_empty() || text_segment.contains('\n') {
                if let Some(top) = stack.last_mut() {
                    unescape_xml_into(text_segment, &mut top.text);
                }
            }
        }

        pos = next_lt + 1;
        if pos >= len {
            break;
        }

        // Skip comments, CDATA, processing instructions and doctype declarations
        if bytes[pos] == b'?' || bytes[pos] == b'!' {
            if xml[pos..].starts_with("!--") {
                if let Some(end_idx) = xml[pos..].find("-->") {
                    pos += end_idx + 3;
                } else {
                    pos = len;
                }
            } else if xml[pos..].starts_with("![CDATA[") {
                let cdata_start = pos + 8;
                if let Some(end_rel) = xml[cdata_start..].find("]]>") {
                    if let Some(top) = stack.last_mut() {
                        top.text.push_str(&xml[cdata_start..cdata_start + end_rel]);
                    }
                    pos = cdata_start + end_rel + 3;
                } else {
                    pos = len;
                }
            } else if let Some(end_idx) = xml[pos..].find('>') {
                pos += end_idx + 1;
            } else {
                pos = len;
            }
            continue;
        }

        let is_end_tag = if bytes[pos] == b'/' {
            pos += 1;
            true
        } else {
            false
        };

        let tag_start = pos;
        while pos < len
            && !bytes[pos].is_ascii_whitespace()
            && bytes[pos] != b'>'
            && bytes[pos] != b'/'
        {
            pos += 1;
        }
        let tag_name = &xml[tag_start..pos];

        let mut attrs = Vec::new();
        let mut self_closing = false;

        while pos < len {
            while pos < len && bytes[pos].is_ascii_whitespace() {
                pos += 1;
            }
            if pos >= len {
                break;
            }
            if bytes[pos] == b'>' {
                pos += 1;
                break;
            }
            if bytes[pos] == b'/' {
                if pos + 1 < len && bytes[pos + 1] == b'>' {
                    self_closing = true;
                    pos += 2;
                    break;
                }
                pos += 1;
                continue;
            }

            let key_start = pos;
            while pos < len
                && !bytes[pos].is_ascii_whitespace()
                && bytes[pos] != b'='
                && bytes[pos] != b'>'
                && bytes[pos] != b'/'
            {
                pos += 1;
            }
            let key = &xml[key_start..pos];

            while pos < len && bytes[pos].is_ascii_whitespace() {
                pos += 1;
            }
            if pos < len && bytes[pos] == b'=' {
                pos += 1;
                while pos < len && bytes[pos].is_ascii_whitespace() {
                    pos += 1;
                }
                if pos < len && (bytes[pos] == b'"' || bytes[pos] == b'\'') {
                    let quote = bytes[pos];
                    pos += 1;
                    let val_start = pos;
                    while pos < len && bytes[pos] != quote {
                        pos += 1;
                    }
                    let val = &xml[val_start..pos];
                    if pos < len && bytes[pos] == quote {
                        pos += 1;
                    }
                    if !key.is_empty() {
                        let is_metafile = key == "CompressedEnhancedMetafile"
                            || key == "WindowsMetafile"
                            || key == "EnhancedMetafile"
                            || key == "TIFF"
                            || key.ends_with("Metafile");
                        if !is_metafile {
                            attrs.push((key, val));
                        }
                    }
                }
            }
        }

        if is_end_tag {
            if let Some(match_idx) = stack.iter().rposition(|n| n.tag == tag_name)
                && match_idx > 0
            {
                while stack.len() > match_idx {
                    if let Some(finished) = stack.pop()
                        && let Some(parent) = stack.last_mut()
                    {
                        parent.children.push(finished);
                    }
                }
            }
        } else {
            let new_node = XmlNode {
                tag: tag_name,
                attrs,
                text: String::new(),
                children: Vec::new(),
            };
            if self_closing {
                if let Some(top) = stack.last_mut() {
                    top.children.push(new_node);
                }
            } else {
                stack.push(new_node);
            }
        }
    }

    while stack.len() > 1 {
        if let Some(child) = stack.pop() {
            if let Some(parent) = stack.last_mut() {
                parent.children.push(child);
            }
        }
    }

    stack.pop().ok_or_else(|| "Empty XML document".to_string())
}

pub fn unescape_xml_into(s: &str, out: &mut String) {
    if !s.contains('&') {
        out.push_str(s);
        return;
    }
    let mut remainder = s;
    while let Some(amp_pos) = remainder.find('&') {
        out.push_str(&remainder[..amp_pos]);
        remainder = &remainder[amp_pos..];
        if let Some(semi_pos) = remainder.find(';') {
            let entity = &remainder[1..semi_pos];
            match entity {
                "lt" => out.push('<'),
                "gt" => out.push('>'),
                "amp" => out.push('&'),
                "apos" => out.push('\''),
                "quot" => out.push('"'),
                _ if entity.starts_with("#x") || entity.starts_with("#X") => {
                    if let Ok(cp) = u32::from_str_radix(&entity[2..], 16)
                        && let Some(ch) = char::from_u32(cp)
                    {
                        out.push(ch);
                    } else {
                        out.push_str(&remainder[..=semi_pos]);
                    }
                }
                _ if entity.starts_with('#') => {
                    if let Ok(cp) = entity[1..].parse::<u32>()
                        && let Some(ch) = char::from_u32(cp)
                    {
                        out.push(ch);
                    } else {
                        out.push_str(&remainder[..=semi_pos]);
                    }
                }
                _ => {
                    out.push_str(&remainder[..=semi_pos]);
                }
            }
            remainder = &remainder[semi_pos + 1..];
        } else {
            out.push_str(remainder);
            remainder = "";
            break;
        }
    }
    out.push_str(remainder);
}
