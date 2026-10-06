use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize)]
pub enum Element {
    H,
    C,
    N,
    O,
    F,
    P,
    S,
    Cl,
    Br,
    I,
    B,
    Si,
}

impl Element {
    pub fn symbol(&self) -> &'static str {
        match self {
            Element::H => "H",
            Element::C => "C",
            Element::N => "N",
            Element::O => "O",
            Element::F => "F",
            Element::P => "P",
            Element::S => "S",
            Element::Cl => "Cl",
            Element::Br => "Br",
            Element::I => "I",
            Element::B => "B",
            Element::Si => "Si",
        }
    }

    pub fn atomic_number(&self) -> u8 {
        match self {
            Element::H => 1,
            Element::B => 5,
            Element::C => 6,
            Element::N => 7,
            Element::O => 8,
            Element::F => 9,
            Element::Si => 14,
            Element::P => 15,
            Element::S => 16,
            Element::Cl => 17,
            Element::Br => 35,
            Element::I => 53,
        }
    }

    pub fn from_atomic_number(num: u8) -> Option<Self> {
        match num {
            1 => Some(Element::H),
            5 => Some(Element::B),
            6 => Some(Element::C),
            7 => Some(Element::N),
            8 => Some(Element::O),
            9 => Some(Element::F),
            14 => Some(Element::Si),
            15 => Some(Element::P),
            16 => Some(Element::S),
            17 => Some(Element::Cl),
            35 => Some(Element::Br),
            53 => Some(Element::I),
            _ => None,
        }
    }

    pub fn from_symbol(sym: &str) -> Option<Self> {
        match sym.trim() {
            "H" => Some(Element::H),
            "C" => Some(Element::C),
            "N" => Some(Element::N),
            "O" => Some(Element::O),
            "F" => Some(Element::F),
            "P" => Some(Element::P),
            "S" => Some(Element::S),
            "Cl" => Some(Element::Cl),
            "Br" => Some(Element::Br),
            "I" => Some(Element::I),
            "B" => Some(Element::B),
            "Si" => Some(Element::Si),
            _ => None,
        }
    }

    pub fn name(&self) -> &'static str {
        match self {
            Element::H => "Hydrogen",
            Element::C => "Carbon",
            Element::N => "Nitrogen",
            Element::O => "Oxygen",
            Element::F => "Fluorine",
            Element::P => "Phosphorus",
            Element::S => "Sulfur",
            Element::Cl => "Chlorine",
            Element::Br => "Bromine",
            Element::I => "Iodine",
            Element::B => "Boron",
            Element::Si => "Silicon",
        }
    }

    pub fn atomic_weight(&self) -> f64 {
        match self {
            Element::H => 1.008,
            Element::C => 12.011,
            Element::N => 14.007,
            Element::O => 15.999,
            Element::F => 18.998,
            Element::P => 30.974,
            Element::S => 32.06,
            Element::Cl => 35.45,
            Element::Br => 79.904,
            Element::I => 126.904,
            Element::B => 10.81,
            Element::Si => 28.085,
        }
    }

    pub fn standard_valence(&self) -> u8 {
        match self {
            Element::H | Element::F | Element::Cl | Element::Br | Element::I => 1,
            Element::O | Element::S => 2,
            Element::N | Element::P | Element::B => 3,
            Element::C | Element::Si => 4,
        }
    }

    pub fn cpk_color(&self) -> (u8, u8, u8) {
        match self {
            Element::H => (200, 200, 200),
            Element::C => (40, 40, 40),
            Element::N => (48, 80, 248),
            Element::O => (230, 40, 40),
            Element::F => (144, 224, 80),
            Element::Cl => (31, 200, 31),
            Element::Br => (166, 41, 41),
            Element::I => (148, 0, 148),
            Element::P => (255, 128, 0),
            Element::S => (210, 180, 0),
            Element::B => (255, 181, 181),
            Element::Si => (120, 150, 170),
        }
    }
}
