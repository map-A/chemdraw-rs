# 类反汇编规范：`Avoid`

- **所属子系统**：`03_layout_cleanup`
- **二进制来源**：`CoreChemistry`
- **方法总数**：740

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Avoid::Rectangle::~Rectangle()` | 24 | Medium |
| `Avoid::Polygon::~Polygon()` | 24 | Medium |
| `Avoid::ShapeRef::ShapeRef(Avoid::Router*, Avoid::Polygon&, unsigned int)` | 93 | Complex |
| `Avoid::ShapeRef::ShapeRef(Avoid::Router*, Avoid::Polygon&, unsigned int)` | 1 | Trivial/Inline |
| `Avoid::ShapeRef::~ShapeRef()` | 19 | Medium |
| `Avoid::err_printf(char const*, ...)` | 14 | Medium |
| `Avoid::ShapeRef::~ShapeRef()` | 1 | Trivial/Inline |
| `Avoid::ShapeRef::~ShapeRef()` | 5 | Medium |
| `Avoid::ShapeRef::moveAttachedConns(Avoid::Polygon const&)` | 64 | Complex |
| `Avoid::ShapeRef::transformConnectionPinPositions(Avoid::ShapeTransformationType)` | 246 | Complex |
| `Avoid::ShapeRef::polygon() const` | 2 | Trivial/Inline |
| `Avoid::ShapeRef::outputCode(__sFILE*) const` | 109 | Complex |
| `Avoid::ShapeRef::position() const` | 19 | Medium |
| `Avoid::ShapeRef::setCentrePos(Avoid::Point const&)` | 21 | Medium |
| `Avoid::HyperedgeImprover::HyperedgeImprover()` | 34 | Complex |
| `Avoid::HyperedgeImprover::clear()` | 39 | Complex |
| `Avoid::HyperedgeImprover::HyperedgeImprover()` | 1 | Trivial/Inline |
| `Avoid::HyperedgeImprover::setRouter(Avoid::Router*)` | 2 | Trivial/Inline |
| `Avoid::HyperedgeImprover::createShiftSegmentsForDimensionExcluding(Avoid::HyperedgeTreeNode*, unsigned long, Avoid::HyperedgeTreeEdge*, std::__1::list<Avoid::ShiftSegment*, std::__1::allocator<Avoid::ShiftSegment*>>&)` | 29 | Medium |
| `Avoid::HyperedgeImprover::createShiftSegmentsForDimensionExcluding(Avoid::HyperedgeTreeEdge*, unsigned long, Avoid::HyperedgeTreeNode*, std::__1::list<Avoid::ShiftSegment*, std::__1::allocator<Avoid::ShiftSegment*>>&)` | 77 | Complex |
| `Avoid::HyperedgeImprover::mergeOverlappingSegments(std::__1::list<Avoid::ShiftSegment*, std::__1::allocator<Avoid::ShiftSegment*>>&)` | 49 | Complex |
| `Avoid::HyperedgeShiftSegment::mergesWith(Avoid::HyperedgeShiftSegment*)` | 118 | Complex |
| `Avoid::HyperedgeImprover::buildHyperedgeSegments(unsigned long)` | 81 | Complex |
| `Avoid::HyperedgeImprover::removeZeroLengthEdges()` | 45 | Complex |
| `Avoid::HyperedgeImprover::removeZeroLengthEdges(Avoid::HyperedgeTreeNode*, Avoid::HyperedgeTreeEdge*)` | 119 | Complex |
| `Avoid::HyperedgeImprover::moveJunctionsAlongCommonEdges()` | 46 | Complex |
| `Avoid::HyperedgeImprover::moveJunctionAlongCommonEdge(Avoid::HyperedgeTreeNode*, bool&)` | 542 | Complex |
| `Avoid::HyperedgeImprover::removeZeroLengthEdges(Avoid::HyperedgeTreeEdge*, Avoid::HyperedgeTreeNode*)` | 26 | Medium |
| `Avoid::HyperedgeImprover::nudgeHyperedgeSegments(unsigned long, unsigned int&)` | 87 | Complex |
| `Avoid::HyperedgeShiftSegment::setBalanceCount()` | 104 | Complex |
| `Avoid::HyperedgeShiftSegment::adjustPosition()` | 102 | Complex |
| `Avoid::HyperedgeImprover::outputHyperedgesToSVG(unsigned int, Avoid::HyperedgeShiftSegment*)` | 1 | Trivial/Inline |
| `Avoid::HyperedgeImprover::writeHyperedgeSegmentsBackToConnPaths()` | 49 | Complex |
| `Avoid::HyperedgeImprover::getEndpoints(Avoid::JunctionRef*, Avoid::JunctionRef*, std::__1::set<Avoid::VertInf*, std::__1::less<Avoid::VertInf*>, std::__1::allocator<Avoid::VertInf*>>&)` | 85 | Complex |
| `Avoid::HyperedgeImprover::execute(bool)` | 564 | Complex |
| `Avoid::HyperedgeImprover::newAndDeletedObjectLists() const` | 59 | Complex |
| `Avoid::HyperedgeNewAndDeletedObjectLists::~HyperedgeNewAndDeletedObjectLists()` | 18 | Medium |
| `Avoid::HyperedgeShiftSegment::HyperedgeShiftSegment(Avoid::HyperedgeTreeNode*, Avoid::HyperedgeTreeNode*, unsigned long, bool)` | 53 | Complex |
| `Avoid::HyperedgeShiftSegment::~HyperedgeShiftSegment()` | 1 | Trivial/Inline |
| `Avoid::HyperedgeShiftSegment::~HyperedgeShiftSegment()` | 5 | Medium |
| `Avoid::HyperedgeShiftSegment::lowPoint()` | 4 | Trivial/Inline |
| `Avoid::HyperedgeShiftSegment::highPoint()` | 14 | Medium |
| `Avoid::HyperedgeShiftSegment::lowPoint() const` | 4 | Trivial/Inline |
| `Avoid::HyperedgeShiftSegment::highPoint() const` | 14 | Medium |
| `Avoid::HyperedgeShiftSegment::overlapsWith(Avoid::ShiftSegment const*, unsigned long) const` | 68 | Complex |
| `Avoid::HyperedgeShiftSegment::immovable() const` | 2 | Trivial/Inline |
| `Avoid::HyperedgeShiftSegment::~HyperedgeShiftSegment()` | 34 | Complex |
| `Avoid::CmpNodePos::operator()(Avoid::Node const*, Avoid::Node const*) const` | 19 | Medium |
| `Avoid::Node::Node(Avoid::Obstacle*, double)` | 24 | Medium |
| `Avoid::Node::Node(Avoid::Obstacle*, double)` | 24 | Medium |
| `Avoid::Node::Node(Avoid::VertInf*, double)` | 13 | Medium |
| `Avoid::Node::Node(Avoid::VertInf*, double)` | 13 | Medium |
| `Avoid::Node::Node(Avoid::ShiftSegment*, double)` | 11 | Medium |
| `Avoid::Node::Node(Avoid::ShiftSegment*, double)` | 11 | Medium |
| `Avoid::Node::~Node()` | 1 | Trivial/Inline |
| `Avoid::Node::~Node()` | 1 | Trivial/Inline |
| `Avoid::Node::~Node()` | 1 | Trivial/Inline |
| `Avoid::Node::firstObstacleAbove(unsigned long)` | 14 | Medium |
| `Avoid::Node::firstObstacleBelow(unsigned long)` | 14 | Medium |
| `Avoid::Node::markShiftSegmentsAbove(unsigned long)` | 21 | Medium |
| `Avoid::Node::markShiftSegmentsBelow(unsigned long)` | 21 | Medium |
| `Avoid::Node::findFirstPointAboveAndBelow(unsigned long, double, double&, double&, double&, double&)` | 82 | Complex |
| `Avoid::Node::firstPointAbove(unsigned long)` | 28 | Medium |
| `Avoid::Node::firstPointBelow(unsigned long)` | 28 | Medium |
| `Avoid::Node::isInsideShape(unsigned long)` | 28 | Medium |
| `Avoid::Event::Event(Avoid::EventType, Avoid::Node*, double)` | 4 | Trivial/Inline |
| `Avoid::Event::Event(Avoid::EventType, Avoid::Node*, double)` | 4 | Trivial/Inline |
| `Avoid::compare_events(void const*, void const*)` | 21 | Medium |
| `Avoid::buildConnectorRouteCheckpointCache(Avoid::Router*)` | 238 | Complex |
| `Avoid::clearConnectorRouteCheckpointCache(Avoid::Router*)` | 23 | Medium |
| `Avoid::buildOrthogonalChannelInfo(Avoid::Router*, unsigned long, std::__1::list<Avoid::ShiftSegment*, std::__1::allocator<Avoid::ShiftSegment*>>&)` | 283 | Complex |
| `Avoid::processShiftEvent(std::__1::set<Avoid::Node*, Avoid::CmpNodePos, std::__1::allocator<Avoid::Node*>>&, Avoid::Event*, unsigned long, unsigned int)` | 140 | Complex |
| `Avoid::ClusterRef::ClusterRef(Avoid::Router*, Avoid::Polygon&, unsigned int)` | 39 | Complex |
| `Avoid::ReferencingPolygon::~ReferencingPolygon()` | 20 | Medium |
| `Avoid::ClusterRef::ClusterRef(Avoid::Router*, Avoid::Polygon&, unsigned int)` | 1 | Trivial/Inline |
| `Avoid::ClusterRef::~ClusterRef()` | 48 | Complex |
| `Avoid::ClusterRef::~ClusterRef()` | 1 | Trivial/Inline |
| `Avoid::ClusterRef::makeActive()` | 25 | Medium |
| `Avoid::ClusterRef::makeInactive()` | 18 | Medium |
| `Avoid::ClusterRef::setNewPoly(Avoid::Polygon&)` | 100 | Complex |
| `Avoid::ClusterRef::id() const` | 2 | Trivial/Inline |
| `Avoid::ClusterRef::polygon()` | 2 | Trivial/Inline |
| `Avoid::ClusterRef::rectangularPolygon()` | 2 | Trivial/Inline |
| `Avoid::ClusterRef::router() const` | 2 | Trivial/Inline |
| `Avoid::ConnEnd::ConnEnd()` | 18 | Medium |
| `Avoid::ConnEnd::ConnEnd()` | 18 | Medium |
| `Avoid::ConnEnd::ConnEnd(Avoid::Point const&)` | 11 | Medium |
| `Avoid::ConnEnd::ConnEnd(Avoid::Point const&)` | 11 | Medium |
| `Avoid::ConnEnd::ConnEnd(Avoid::Point const&, unsigned int)` | 10 | Medium |
| `Avoid::ConnEnd::ConnEnd(Avoid::Point const&, unsigned int)` | 10 | Medium |
| `Avoid::ConnEnd::ConnEnd(Avoid::ShapeRef*, unsigned int)` | 32 | Medium |
| `Avoid::ConnEnd::ConnEnd(Avoid::ShapeRef*, unsigned int)` | 32 | Medium |
| `Avoid::ConnEnd::ConnEnd(Avoid::JunctionRef*)` | 28 | Medium |
| `Avoid::ConnEnd::ConnEnd(Avoid::JunctionRef*)` | 28 | Medium |
| `Avoid::ConnEnd::~ConnEnd()` | 1 | Trivial/Inline |
| `Avoid::ConnEnd::~ConnEnd()` | 1 | Trivial/Inline |
| `Avoid::ConnEnd::type() const` | 2 | Trivial/Inline |
| `Avoid::ConnEnd::position() const` | 53 | Complex |
| `Avoid::ConnEnd::directions() const` | 6 | Medium |
| `Avoid::ConnEnd::shape() const` | 9 | Medium |
| `Avoid::ConnEnd::junction() const` | 9 | Medium |
| `Avoid::ConnEnd::pinClassId() const` | 2 | Trivial/Inline |
| `Avoid::ConnEnd::isPinConnection() const` | 5 | Medium |
| `Avoid::ConnEnd::endpointType() const` | 10 | Medium |
| `Avoid::ConnEnd::usePin(Avoid::ShapeConnectionPin*)` | 14 | Medium |
| `Avoid::ConnEnd::usePinVertex(Avoid::VertInf*)` | 37 | Complex |
| `Avoid::ConnEnd::possiblePinPoints() const` | 11 | Medium |
| `Avoid::ConnEnd::freeActivePin()` | 16 | Medium |
| `Avoid::ConnEnd::connect(Avoid::ConnRef*)` | 12 | Medium |
| `Avoid::ConnEnd::disconnect(bool)` | 35 | Complex |
| `Avoid::ConnEnd::assignPinVisibilityTo(Avoid::VertInf*, Avoid::VertInf*)` | 174 | Complex |
| `Avoid::ConnEnd::getHyperedgeVertex(Avoid::Router*) const` | 78 | Complex |
| `Avoid::ConnEnd::outputCode(__sFILE*, char const*) const` | 54 | Complex |
| `Avoid::inBetween(Avoid::Point const&, Avoid::Point const&, Avoid::Point const&)` | 30 | Medium |
| `Avoid::colinear(Avoid::Point const&, Avoid::Point const&, Avoid::Point const&, double)` | 47 | Complex |
| `Avoid::pointOnLine(Avoid::Point const&, Avoid::Point const&, Avoid::Point const&, double)` | 50 | Complex |
| `Avoid::segmentIntersect(Avoid::Point const&, Avoid::Point const&, Avoid::Point const&, Avoid::Point const&)` | 49 | Complex |
| `Avoid::segmentShapeIntersect(Avoid::Point const&, Avoid::Point const&, Avoid::Point const&, Avoid::Point const&, bool&)` | 71 | Complex |
| `Avoid::inValidRegion(bool, Avoid::Point const&, Avoid::Point const&, Avoid::Point const&, Avoid::Point const&)` | 48 | Complex |
| `Avoid::cornerSide(Avoid::Point const&, Avoid::Point const&, Avoid::Point const&, Avoid::Point const&)` | 42 | Complex |
| `Avoid::euclideanDist(Avoid::Point const&, Avoid::Point const&)` | 8 | Medium |
| `Avoid::manhattanDist(Avoid::Point const&, Avoid::Point const&)` | 5 | Medium |
| `Avoid::dist(Avoid::Point const&, Avoid::Point const&)` | 8 | Medium |
| `Avoid::totalLength(Avoid::Polygon const&)` | 39 | Complex |
| `Avoid::angle(Avoid::Point const&, Avoid::Point const&, Avoid::Point const&)` | 18 | Medium |
| `Avoid::inPoly(Avoid::Polygon const&, Avoid::Point const&, bool)` | 51 | Complex |
| `Avoid::inPolyGen(Avoid::PolygonInterface const&, Avoid::Point const&)` | 108 | Complex |
| `Avoid::segmentIntersectPoint(Avoid::Point const&, Avoid::Point const&, Avoid::Point const&, Avoid::Point const&, double*, double*)` | 82 | Complex |
| `Avoid::rayIntersectPoint(Avoid::Point const&, Avoid::Point const&, Avoid::Point const&, Avoid::Point const&, double*, double*)` | 31 | Medium |
| `Avoid::rotationalAngle(Avoid::Point const&)` | 38 | Complex |
| `Avoid::fixConnectionPointVisibilityOnOutsideOfVisibilityGraph(Avoid::Event**, unsigned long, unsigned int)` | 37 | Complex |
| `Avoid::generateStaticOrthogonalVisGraph(Avoid::Router*)` | 570 | Complex |
| `Avoid::processEventVert(Avoid::Router*, std::__1::set<Avoid::Node*, Avoid::CmpNodePos, std::__1::allocator<Avoid::Node*>>&, Avoid::SegmentListWrapper&, Avoid::Event*, unsigned int)` | 468 | Complex |
| `Avoid::processEventHori(Avoid::Router*, std::__1::set<Avoid::Node*, Avoid::CmpNodePos, std::__1::allocator<Avoid::Node*>>&, Avoid::SegmentListWrapper&, Avoid::Event*, unsigned int)` | 373 | Complex |
| `Avoid::LineSegment::addEdgeHorizontal(Avoid::Router*)` | 16 | Medium |
| `Avoid::LineSegment::generateVisibilityEdgesFromBreakpointSet(Avoid::Router*, unsigned long)` | 351 | Complex |
| `Avoid::ImproveOrthogonalRoutes::ImproveOrthogonalRoutes(Avoid::Router*)` | 10 | Medium |
| `Avoid::ImproveOrthogonalRoutes::ImproveOrthogonalRoutes(Avoid::Router*)` | 10 | Medium |
| `Avoid::ImproveOrthogonalRoutes::execute()` | 95 | Complex |
| `Avoid::ImproveOrthogonalRoutes::simplifyOrthogonalRoutes()` | 54 | Complex |
| `Avoid::buildOrthogonalNudgingSegments(Avoid::Router*, unsigned long, std::__1::list<Avoid::ShiftSegment*, std::__1::allocator<Avoid::ShiftSegment*>>&)` | 596 | Complex |
| `Avoid::ImproveOrthogonalRoutes::nudgeOrthogonalRoutes(unsigned long, bool)` | 1289 | Complex |
| `Avoid::ImproveOrthogonalRoutes::buildOrthogonalNudgingOrderInfo()` | 243 | Complex |
| `Avoid::NudgingShiftSegment::createSolverVariable(bool)` | 84 | Complex |
| `Avoid::NudgingShiftSegment::shouldAlignWith(Avoid::ShiftSegment const*, unsigned long) const` | 147 | Complex |
| `Avoid::NudgingShiftSegment::updatePositionsFromSolver(bool)` | 38 | Complex |
| `Avoid::improveOrthogonalRoutes(Avoid::Router*)` | 36 | Complex |
| `Avoid::ImproveOrthogonalRoutes::~ImproveOrthogonalRoutes()` | 16 | Medium |
| `Avoid::SegmentListWrapper::insert(Avoid::LineSegment)` | 64 | Complex |
| `Avoid::LineSegment::~LineSegment()` | 14 | Medium |
| `Avoid::LineSegment::overlaps(Avoid::LineSegment const&) const` | 26 | Medium |
| `Avoid::PosVertInf::operator<(Avoid::PosVertInf const&) const` | 45 | Complex |
| `Avoid::LineSegment::LineSegment(double const&, double const&, double const&, bool, Avoid::VertInf*, Avoid::VertInf*)` | 52 | Complex |
| `Avoid::LineSegment::LineSegment(double const&, double const&, Avoid::VertInf*)` | 46 | Complex |
| `Avoid::LineSegment::insertBreakpointsBegin(Avoid::Router*, Avoid::LineSegment&)` | 82 | Complex |
| `Avoid::LineSegment::insertBreakpointsFinish(Avoid::Router*, Avoid::LineSegment&)` | 82 | Complex |
| `Avoid::LineSegment::addEdgeHorizontalTillIntersection(Avoid::Router*, Avoid::LineSegment&)` | 68 | Complex |
| `Avoid::LineSegment::beginVertInf() const` | 20 | Medium |
| `Avoid::LineSegment::finishVertInf() const` | 30 | Medium |
| `Avoid::LineSegment::horiCommitBegin(Avoid::Router*, Avoid::VertInf*)` | 58 | Complex |
| `Avoid::LineSegment::horiCommitFinish(Avoid::Router*, Avoid::VertInf*)` | 69 | Complex |
| `Avoid::LineSegment::commitPositionX(Avoid::Router*, double)` | 63 | Complex |
| `Avoid::LineSegment::addSegmentsUpTo(double)` | 68 | Complex |
| `Avoid::LineSegment::setLongRangeVisibilityFlags(unsigned long)` | 131 | Complex |
| `Avoid::insideRectBounds(Avoid::Point const&, std::__1::pair<Avoid::Point, Avoid::Point> const&)` | 60 | Complex |
| `Avoid::NudgingShiftSegment::NudgingShiftSegment(Avoid::ConnRef*, unsigned long, unsigned long, unsigned long)` | 119 | Complex |
| `Avoid::NudgingShiftSegment::~NudgingShiftSegment()` | 1 | Trivial/Inline |
| `Avoid::NudgingShiftSegment::~NudgingShiftSegment()` | 5 | Medium |
| `Avoid::NudgingShiftSegment::lowPoint()` | 14 | Medium |
| `Avoid::NudgingShiftSegment::highPoint()` | 14 | Medium |
| `Avoid::NudgingShiftSegment::lowPoint() const` | 14 | Medium |
| `Avoid::NudgingShiftSegment::highPoint() const` | 14 | Medium |
| `Avoid::NudgingShiftSegment::overlapsWith(Avoid::ShiftSegment const*, unsigned long) const` | 126 | Complex |
| `Avoid::NudgingShiftSegment::immovable() const` | 8 | Medium |
| `Avoid::NudgingShiftSegment::~NudgingShiftSegment()` | 20 | Medium |
| `Avoid::NudgingShiftSegment::NudgingShiftSegment(Avoid::ConnRef*, unsigned long, unsigned long, bool, bool, unsigned long, double, double)` | 105 | Complex |
| `Avoid::NudgingShiftSegment::mergeWith(Avoid::ShiftSegment const*, unsigned long)` | 93 | Complex |
| `Avoid::CmpLineOrder::operator()(Avoid::ShiftSegment const*, Avoid::ShiftSegment const*, bool*) const` | 135 | Complex |
| `Avoid::CmpIndexes::operator()(unsigned long, unsigned long)` | 30 | Medium |
| `Avoid::NudgingShiftSegment::fixedOrder(bool&) const` | 43 | Complex |
| `Avoid::NudgingShiftSegment::lowC() const` | 30 | Medium |
| `Avoid::NudgingShiftSegment::highC() const` | 30 | Medium |
| `Avoid::NudgingShiftSegment::hasCheckpointAtPosition(double, unsigned long) const` | 39 | Complex |
| `Avoid::PotentialSegmentConstraint::operator<(Avoid::PotentialSegmentConstraint) const` | 25 | Medium |
| `Avoid::bends(Avoid::Point const&, unsigned int, Avoid::Point const&, unsigned int)` | 94 | Complex |
| `Avoid::AStarPathPrivate::estimatedCost(Avoid::ConnRef*, Avoid::Point const*, Avoid::Point const&) const` | 155 | Complex |
| `Avoid::AStarPath::AStarPath()` | 17 | Medium |
| `Avoid::AStarPath::AStarPath()` | 17 | Medium |
| `Avoid::AStarPath::~AStarPath()` | 12 | Medium |
| `Avoid::AStarPath::~AStarPath()` | 1 | Trivial/Inline |
| `Avoid::AStarPath::search(Avoid::ConnRef*, Avoid::VertInf*, Avoid::VertInf*, Avoid::VertInf*)` | 2 | Trivial/Inline |
| `Avoid::AStarPathPrivate::search(Avoid::ConnRef*, Avoid::VertInf*, Avoid::VertInf*, Avoid::VertInf*)` | 1216 | Complex |
| `Avoid::AStarPathPrivate::determineEndPointLocation(double, Avoid::VertInf*, Avoid::VertInf*, Avoid::VertInf*, int)` | 169 | Complex |
| `Avoid::cost(Avoid::ConnRef*, double, Avoid::VertInf*, Avoid::VertInf*, Avoid::ANode*)` | 588 | Complex |
| `Avoid::AStarPathPrivate::newANode(Avoid::ANode const&, bool)` | 108 | Complex |
| `Avoid::AStarPathPrivate::~AStarPathPrivate()` | 36 | Complex |
| `Avoid::constructPolygonPath(Avoid::Polygon&, Avoid::VertInf*, Avoid::VertInf*, Avoid::ANode*)` | 111 | Complex |
| `Avoid::CmpVisEdgeRotation::operator()(Avoid::EdgeInf const*, Avoid::EdgeInf const*) const` | 26 | Medium |
| `Avoid::Point::Point()` | 4 | Trivial/Inline |
| `Avoid::Point::Point()` | 4 | Trivial/Inline |
| `Avoid::Point::Point(double, double)` | 5 | Medium |
| `Avoid::Point::Point(double, double)` | 5 | Medium |
| `Avoid::Point::operator==(Avoid::Point const&) const` | 12 | Medium |
| `Avoid::Point::operator!=(Avoid::Point const&) const` | 12 | Medium |
| `Avoid::Point::equals(Avoid::Point const&, double) const` | 14 | Medium |
| `Avoid::Point::operator<(Avoid::Point const&) const` | 9 | Medium |
| `Avoid::Point::operator[](unsigned long)` | 4 | Trivial/Inline |
| `Avoid::Point::operator[](unsigned long) const` | 4 | Trivial/Inline |
| `Avoid::Point::operator+(Avoid::Point const&) const` | 8 | Medium |
| `Avoid::Point::operator-(Avoid::Point const&) const` | 8 | Medium |
| `Avoid::ReferencingPolygon::ReferencingPolygon(Avoid::Polygon const&, Avoid::Router const*)` | 106 | Complex |
| `Avoid::ReferencingPolygon::ReferencingPolygon(Avoid::Polygon const&, Avoid::Router const*)` | 1 | Trivial/Inline |
| `Avoid::ReferencingPolygon::ReferencingPolygon()` | 7 | Medium |
| `Avoid::ReferencingPolygon::ReferencingPolygon()` | 7 | Medium |
| `Avoid::ReferencingPolygon::clear()` | 5 | Medium |
| `Avoid::ReferencingPolygon::empty() const` | 4 | Trivial/Inline |
| `Avoid::ReferencingPolygon::size() const` | 4 | Trivial/Inline |
| `Avoid::ReferencingPolygon::id() const` | 2 | Trivial/Inline |
| `Avoid::ReferencingPolygon::at(unsigned long) const` | 13 | Medium |
| `Avoid::PolygonInterface::offsetBoundingBox(double) const` | 93 | Complex |
| `Avoid::Box::length(unsigned long) const` | 9 | Medium |
| `Avoid::Box::width() const` | 4 | Trivial/Inline |
| `Avoid::Box::height() const` | 4 | Trivial/Inline |
| `Avoid::Polygon::Polygon()` | 9 | Medium |
| `Avoid::Polygon::Polygon()` | 9 | Medium |
| `Avoid::Polygon::Polygon(int)` | 19 | Medium |
| `Avoid::Polygon::Polygon(int)` | 19 | Medium |
| `Avoid::Polygon::Polygon(Avoid::PolygonInterface const&)` | 66 | Complex |
| `Avoid::Polygon::Polygon(Avoid::PolygonInterface const&)` | 1 | Trivial/Inline |
| `Avoid::PolygonInterface::boundingRectPolygon() const` | 32 | Medium |
| `Avoid::Rectangle::Rectangle(Avoid::Point const&, Avoid::Point const&)` | 1 | Trivial/Inline |
| `Avoid::PolygonInterface::offsetPolygon(double) const` | 555 | Complex |
| `Avoid::Polygon::size() const` | 7 | Medium |
| `Avoid::Polygon::clear()` | 5 | Medium |
| `Avoid::Polygon::empty() const` | 4 | Trivial/Inline |
| `Avoid::Polygon::id() const` | 2 | Trivial/Inline |
| `Avoid::Polygon::at(unsigned long) const` | 4 | Trivial/Inline |
| `Avoid::Polygon::setPoint(unsigned long, Avoid::Point const&)` | 8 | Medium |
| `Avoid::Polygon::translate(double, double)` | 34 | Complex |
| `Avoid::Polygon::simplify() const` | 128 | Complex |
| `Avoid::Polygon::checkpointsOnSegment(unsigned long, int) const` | 113 | Complex |
| `Avoid::Polygon::curvedPolyline(double, bool) const` | 993 | Complex |
| `Avoid::shorten_line(double&, double&, double&, double&, unsigned int, double)` | 130 | Complex |
| `Avoid::Rectangle::Rectangle(Avoid::Point const&, Avoid::Point const&)` | 54 | Complex |
| `Avoid::Rectangle::Rectangle(Avoid::Point const&, double, double)` | 53 | Complex |
| `Avoid::Rectangle::Rectangle(Avoid::Point const&, double, double)` | 1 | Trivial/Inline |
| `Avoid::ReferencingPolygon::~ReferencingPolygon()` | 19 | Medium |
| `Avoid::Polygon::~Polygon()` | 23 | Medium |
| `Avoid::Rectangle::~Rectangle()` | 23 | Medium |
| `Avoid::Obstacle::computeVisibilityNaive()` | 71 | Complex |
| `Avoid::Obstacle::computeVisibilitySweep()` | 24 | Medium |
| `Avoid::vertexSweep(Avoid::VertInf*)` | 713 | Complex |
| `Avoid::vertexVisibility(Avoid::VertInf*, Avoid::VertInf*, bool, bool)` | 101 | Complex |
| `Avoid::EdgePair::setCurrAngle(Avoid::PointPair const&)` | 61 | Complex |
| `Avoid::PointPair::operator<(Avoid::PointPair const&) const` | 15 | Medium |
| `Avoid::PointPair::PointPair(Avoid::Point const&, Avoid::VertInf*)` | 27 | Medium |
| `Avoid::EdgePair::operator==(Avoid::EdgePair const&) const` | 35 | Complex |
| `Avoid::IncSolver::IncSolver(std::__1::vector<Avoid::Variable*, std::__1::allocator<Avoid::Variable*>> const&, std::__1::vector<Avoid::Constraint*, std::__1::allocator<Avoid::Constraint*>> const&)` | 190 | Complex |
| `Avoid::Blocks::Blocks(std::__1::vector<Avoid::Variable*, std::__1::allocator<Avoid::Variable*>> const&)` | 1 | Trivial/Inline |
| `Avoid::IncSolver::IncSolver(std::__1::vector<Avoid::Variable*, std::__1::allocator<Avoid::Variable*>> const&, std::__1::vector<Avoid::Constraint*, std::__1::allocator<Avoid::Constraint*>> const&)` | 1 | Trivial/Inline |
| `Avoid::IncSolver::~IncSolver()` | 20 | Medium |
| `Avoid::Blocks::~Blocks()` | 1 | Trivial/Inline |
| `Avoid::IncSolver::~IncSolver()` | 1 | Trivial/Inline |
| `Avoid::IncSolver::addConstraint(Avoid::Constraint*)` | 147 | Complex |
| `Avoid::IncSolver::printBlocks()` | 1 | Trivial/Inline |
| `Avoid::IncSolver::copyResult()` | 13 | Medium |
| `Avoid::IncSolver::constraintGraphIsCyclic(unsigned int, Avoid::Variable* const*)` | 248 | Complex |
| `Avoid::IncSolver::blockGraphIsCyclic()` | 272 | Complex |
| `Avoid::Block::setUpInConstraints()` | 3 | Trivial/Inline |
| `Avoid::Block::findMinInConstraint()` | 222 | Complex |
| `Avoid::Block::deleteMinInConstraint()` | 37 | Complex |
| `Avoid::Block::setUpOutConstraints()` | 3 | Trivial/Inline |
| `Avoid::Block::findMinOutConstraint()` | 53 | Complex |
| `Avoid::Block::deleteMinOutConstraint()` | 37 | Complex |
| `Avoid::IncSolver::solve()` | 47 | Complex |
| `Avoid::IncSolver::satisfy()` | 514 | Complex |
| `Avoid::Blocks::cost()` | 23 | Medium |
| `Avoid::IncSolver::splitBlocks()` | 199 | Complex |
| `Avoid::IncSolver::mostViolated(std::__1::vector<Avoid::Constraint*, std::__1::allocator<Avoid::Constraint*>>&)` | 86 | Complex |
| `Avoid::Block::merge(Avoid::Block*, Avoid::Constraint*)` | 33 | Complex |
| `Avoid::Block::isActiveDirectedPathBetween(Avoid::Variable const*, Avoid::Variable const*) const` | 32 | Medium |
| `Avoid::Block::splitBetween(Avoid::Variable*, Avoid::Variable*, Avoid::Block*&, Avoid::Block*&)` | 21 | Medium |
| `Avoid::UnsatisfiableException::~UnsatisfiableException()` | 12 | Medium |
| `Avoid::Block::~Block()` | 1 | Trivial/Inline |
| `Avoid::Blocks::cleanup()` | 35 | Complex |
| `Avoid::operator<<(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, Avoid::Constraint const&)` | 244 | Complex |
| `Avoid::IncSolver::moveBlocks()` | 24 | Medium |
| `Avoid::Block::updateWeightedPosition()` | 31 | Medium |
| `Avoid::Block::findMinLM()` | 23 | Medium |
| `Avoid::Block::split(Avoid::Block*&, Avoid::Block*&, Avoid::Constraint*)` | 60 | Complex |
| `Avoid::Blocks::Blocks(std::__1::vector<Avoid::Variable*, std::__1::allocator<Avoid::Variable*>> const&)` | 51 | Complex |
| `Avoid::Block::Block(Avoid::Blocks*, Avoid::Variable*)` | 1 | Trivial/Inline |
| `Avoid::Blocks::~Blocks()` | 31 | Medium |
| `Avoid::Blocks::totalOrder()` | 39 | Complex |
| `Avoid::Blocks::dfsVisit(Avoid::Variable*, std::__1::list<Avoid::Variable*, std::__1::allocator<Avoid::Variable*>>*)` | 35 | Complex |
| `Avoid::Blocks::mergeLeft(Avoid::Block*)` | 105 | Complex |
| `Avoid::Block::merge(Avoid::Block*, Avoid::Constraint*, double)` | 35 | Complex |
| `Avoid::Block::mergeIn(Avoid::Block*)` | 109 | Complex |
| `Avoid::Blocks::removeBlock(Avoid::Block*)` | 3 | Trivial/Inline |
| `Avoid::Blocks::mergeRight(Avoid::Block*)` | 92 | Complex |
| `Avoid::Block::mergeOut(Avoid::Block*)` | 109 | Complex |
| `Avoid::Blocks::split(Avoid::Block*, Avoid::Block*&, Avoid::Block*&, Avoid::Constraint*)` | 126 | Complex |
| `Avoid::Block::cost()` | 18 | Medium |
| `Avoid::PositionStats::addVariable(Avoid::Variable*)` | 14 | Medium |
| `Avoid::Block::addVariable(Avoid::Variable*)` | 79 | Complex |
| `Avoid::Block::Block(Avoid::Blocks*, Avoid::Variable*)` | 28 | Medium |
| `Avoid::Block::~Block()` | 32 | Medium |
| `Avoid::Block::setUpConstraintHeap(std::__1::priority_queue<Avoid::Constraint*, std::__1::vector<Avoid::Constraint*, std::__1::allocator<Avoid::Constraint*>>, Avoid::CompareConstraints>*&, bool)` | 124 | Complex |
| `Avoid::Block::compute_dfdv(Avoid::Variable*, Avoid::Variable*, Avoid::Constraint*&)` | 91 | Complex |
| `Avoid::Block::compute_dfdv(Avoid::Variable*, Avoid::Variable*)` | 72 | Complex |
| `Avoid::Block::split_path(Avoid::Variable*, Avoid::Variable*, Avoid::Variable*, Avoid::Constraint*&, bool)` | 84 | Complex |
| `Avoid::Block::reset_active_lm(Avoid::Variable*, Avoid::Variable*)` | 49 | Complex |
| `Avoid::Block::list_active(Avoid::Variable*, Avoid::Variable*)` | 47 | Complex |
| `Avoid::Block::findMinLMBetween(Avoid::Variable*, Avoid::Variable*)` | 67 | Complex |
| `Avoid::Block::getActivePathBetween(std::__1::vector<Avoid::Constraint*, std::__1::allocator<Avoid::Constraint*>>&, Avoid::Variable const*, Avoid::Variable const*, Avoid::Variable const*) const` | 142 | Complex |
| `Avoid::Block::populateSplitBlock(Avoid::Block*, Avoid::Variable*, Avoid::Variable const*)` | 55 | Complex |
| `Avoid::Block::getActiveDirectedPathBetween(std::__1::vector<Avoid::Constraint*, std::__1::allocator<Avoid::Constraint*>>&, Avoid::Variable const*, Avoid::Variable const*) const` | 83 | Complex |
| `Avoid::operator<<(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, Avoid::Block const&)` | 44 | Complex |
| `Avoid::operator<<(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, Avoid::Variable const&)` | 35 | Complex |
| `Avoid::Constraint::Constraint(Avoid::Variable*, Avoid::Variable*, double, bool)` | 9 | Medium |
| `Avoid::Constraint::Constraint(Avoid::Variable*, Avoid::Variable*, double, bool)` | 9 | Medium |
| `Avoid::Constraint::~Constraint()` | 1 | Trivial/Inline |
| `Avoid::Constraint::~Constraint()` | 1 | Trivial/Inline |
| `Avoid::Constraint::toString() const` | 108 | Complex |
| `Avoid::CompareConstraints::operator()(Avoid::Constraint* const&, Avoid::Constraint* const&) const` | 97 | Complex |
| `Avoid::constraintsRemovingRedundantEqualities(std::__1::vector<Avoid::Variable*, std::__1::allocator<Avoid::Variable*>> const&, std::__1::vector<Avoid::Constraint*, std::__1::allocator<Avoid::Constraint*>> const&)` | 84 | Complex |
| `Avoid::EqualityConstraintSet::isRedundant(Avoid::Variable*, Avoid::Variable*, double)` | 53 | Complex |
| `Avoid::EqualityConstraintSet::mergeSets(Avoid::Variable*, Avoid::Variable*, double)` | 74 | Complex |
| `Avoid::EqualityConstraintSet::EqualityConstraintSet(std::__1::vector<Avoid::Variable*, std::__1::allocator<Avoid::Variable*>>)` | 56 | Complex |
| `Avoid::EqualityConstraintSet::setForVar(Avoid::Variable*)` | 23 | Medium |
| `Avoid::ShapeConnectionPin::ShapeConnectionPin(Avoid::ShapeRef*, unsigned int, double, double, bool, double, unsigned int)` | 31 | Medium |
| `Avoid::ShapeConnectionPin::commonInitForShapeConnection()` | 137 | Complex |
| `Avoid::ShapeConnectionPin::ShapeConnectionPin(Avoid::ShapeRef*, unsigned int, double, double, bool, double, unsigned int)` | 1 | Trivial/Inline |
| `Avoid::ShapeConnectionPin::ShapeConnectionPin(Avoid::ShapeRef*, unsigned int, double, double, double, unsigned int)` | 31 | Medium |
| `Avoid::ShapeConnectionPin::ShapeConnectionPin(Avoid::ShapeRef*, unsigned int, double, double, double, unsigned int)` | 1 | Trivial/Inline |
| `Avoid::ShapeConnectionPin::position(Avoid::Polygon const&) const` | 129 | Complex |
| `Avoid::ShapeConnectionPin::directions() const` | 21 | Medium |
| `Avoid::ShapeConnectionPin::ShapeConnectionPin(Avoid::JunctionRef*, unsigned int, unsigned int)` | 84 | Complex |
| `Avoid::ShapeConnectionPin::ShapeConnectionPin(Avoid::JunctionRef*, unsigned int, unsigned int)` | 1 | Trivial/Inline |
| `Avoid::ShapeConnectionPin::~ShapeConnectionPin()` | 39 | Complex |
| `Avoid::ShapeConnectionPin::~ShapeConnectionPin()` | 1 | Trivial/Inline |
| `Avoid::ShapeConnectionPin::updatePositionAndVisibility()` | 46 | Complex |
| `Avoid::ShapeConnectionPin::updateVisibility()` | 20 | Medium |
| `Avoid::ShapeConnectionPin::setConnectionCost(double)` | 2 | Trivial/Inline |
| `Avoid::ShapeConnectionPin::setExclusive(bool)` | 2 | Trivial/Inline |
| `Avoid::ShapeConnectionPin::isExclusive() const` | 2 | Trivial/Inline |
| `Avoid::ShapeConnectionPin::updatePosition(Avoid::Point const&)` | 2 | Trivial/Inline |
| `Avoid::ShapeConnectionPin::updatePosition(Avoid::Polygon const&)` | 14 | Medium |
| `Avoid::ShapeConnectionPin::outputCode(__sFILE*) const` | 58 | Complex |
| `Avoid::ShapeConnectionPin::ids() const` | 11 | Medium |
| `Avoid::ShapeConnectionPin::containingObjectId() const` | 6 | Medium |
| `Avoid::ShapeConnectionPin::operator==(Avoid::ShapeConnectionPin const&) const` | 38 | Complex |
| `Avoid::ShapeConnectionPin::operator<(Avoid::ShapeConnectionPin const&) const` | 47 | Complex |
| `Avoid::ActionInfo::ActionInfo(Avoid::ActionType, Avoid::ShapeRef*, Avoid::Polygon const&, bool)` | 71 | Complex |
| `Avoid::ActionInfo::ActionInfo(Avoid::ActionType, Avoid::ShapeRef*, Avoid::Polygon const&, bool)` | 1 | Trivial/Inline |
| `Avoid::ActionInfo::ActionInfo(Avoid::ActionType, Avoid::ShapeRef*)` | 23 | Medium |
| `Avoid::ActionInfo::ActionInfo(Avoid::ActionType, Avoid::ShapeRef*)` | 1 | Trivial/Inline |
| `Avoid::ActionInfo::ActionInfo(Avoid::ActionType, Avoid::JunctionRef*, Avoid::Point const&)` | 20 | Medium |
| `Avoid::ActionInfo::ActionInfo(Avoid::ActionType, Avoid::JunctionRef*, Avoid::Point const&)` | 20 | Medium |
| `Avoid::ActionInfo::ActionInfo(Avoid::ActionType, Avoid::JunctionRef*)` | 23 | Medium |
| `Avoid::ActionInfo::ActionInfo(Avoid::ActionType, Avoid::JunctionRef*)` | 1 | Trivial/Inline |
| `Avoid::ActionInfo::ActionInfo(Avoid::ActionType, Avoid::ConnRef*)` | 23 | Medium |
| `Avoid::ActionInfo::ActionInfo(Avoid::ActionType, Avoid::ConnRef*)` | 1 | Trivial/Inline |
| `Avoid::ActionInfo::ActionInfo(Avoid::ActionType, Avoid::ShapeConnectionPin*)` | 23 | Medium |
| `Avoid::ActionInfo::ActionInfo(Avoid::ActionType, Avoid::ShapeConnectionPin*)` | 1 | Trivial/Inline |
| `Avoid::ActionInfo::~ActionInfo()` | 26 | Medium |
| `Avoid::ActionInfo::~ActionInfo()` | 1 | Trivial/Inline |
| `Avoid::ActionInfo::obstacle() const` | 2 | Trivial/Inline |
| `Avoid::ActionInfo::shape() const` | 9 | Medium |
| `Avoid::ActionInfo::conn() const` | 2 | Trivial/Inline |
| `Avoid::ActionInfo::junction() const` | 9 | Medium |
| `Avoid::ActionInfo::addConnEndUpdate(unsigned int, Avoid::ConnEnd const&, bool)` | 59 | Complex |
| `Avoid::ActionInfo::operator==(Avoid::ActionInfo const&) const` | 11 | Medium |
| `Avoid::ActionInfo::operator<(Avoid::ActionInfo const&) const` | 34 | Complex |
| `Avoid::HeapCmpVertInf::operator()(Avoid::VertInf const*, Avoid::VertInf const*) const` | 5 | Medium |
| `Avoid::CmpEdgeInf::operator()(Avoid::EdgeInf const*, Avoid::EdgeInf const*) const` | 16 | Medium |
| `Avoid::MinimumTerminalSpanningTree::MinimumTerminalSpanningTree(Avoid::Router*, std::__1::set<Avoid::VertInf*, std::__1::less<Avoid::VertInf*>, std::__1::allocator<Avoid::VertInf*>>, std::__1::map<Avoid::JunctionRef*, Avoid::HyperedgeTreeNode*, std::__1::less<Avoid::JunctionRef*>, std::__1::allocator<std::__1::pair<Avoid::JunctionRef* const, Avoid::HyperedgeTreeNode*>>>*)` | 92 | Complex |
| `Avoid::MinimumTerminalSpanningTree::MinimumTerminalSpanningTree(Avoid::Router*, std::__1::set<Avoid::VertInf*, std::__1::less<Avoid::VertInf*>, std::__1::allocator<Avoid::VertInf*>>, std::__1::map<Avoid::JunctionRef*, Avoid::HyperedgeTreeNode*, std::__1::less<Avoid::JunctionRef*>, std::__1::allocator<std::__1::pair<Avoid::JunctionRef* const, Avoid::HyperedgeTreeNode*>>>*)` | 1 | Trivial/Inline |
| `Avoid::MinimumTerminalSpanningTree::~MinimumTerminalSpanningTree()` | 44 | Complex |
| `Avoid::MinimumTerminalSpanningTree::~MinimumTerminalSpanningTree()` | 1 | Trivial/Inline |
| `Avoid::MinimumTerminalSpanningTree::rootJunction() const` | 2 | Trivial/Inline |
| `Avoid::MinimumTerminalSpanningTree::makeSet(Avoid::VertInf*)` | 29 | Medium |
| `Avoid::MinimumTerminalSpanningTree::findSet(Avoid::VertInf*)` | 25 | Medium |
| `Avoid::MinimumTerminalSpanningTree::unionSets(std::__1::__list_iterator<std::__1::set<Avoid::VertInf*, std::__1::less<Avoid::VertInf*>, std::__1::allocator<Avoid::VertInf*>>, void*>, std::__1::__list_iterator<std::__1::set<Avoid::VertInf*, std::__1::less<Avoid::VertInf*>, std::__1::allocator<Avoid::VertInf*>>, void*>)` | 39 | Complex |
| `Avoid::MinimumTerminalSpanningTree::addNode(Avoid::VertInf*, Avoid::HyperedgeTreeNode*)` | 94 | Complex |
| `Avoid::MinimumTerminalSpanningTree::buildHyperedgeTreeToRoot(Avoid::VertInf*, Avoid::HyperedgeTreeNode*, Avoid::VertInf*, bool)` | 74 | Complex |
| `Avoid::MinimumTerminalSpanningTree::resetDistsForPath(Avoid::VertInf*, Avoid::VertInf**)` | 40 | Complex |
| `Avoid::MinimumTerminalSpanningTree::rewriteRestOfHyperedge(Avoid::VertInf*, Avoid::VertInf**)` | 48 | Complex |
| `Avoid::MinimumTerminalSpanningTree::constructSequential()` | 621 | Complex |
| `Avoid::MinimumTerminalSpanningTree::connectsWithoutBend(Avoid::VertInf*, Avoid::VertInf*)` | 73 | Complex |
| `Avoid::MinimumTerminalSpanningTree::orthogonalPartner(Avoid::VertInf*, double)` | 57 | Complex |
| `Avoid::MinimumTerminalSpanningTree::removeInvalidBridgingEdges()` | 137 | Complex |
| `Avoid::MinimumTerminalSpanningTree::realVerticesCountingPartners(Avoid::EdgeInf*)` | 36 | Complex |
| `Avoid::MinimumTerminalSpanningTree::getOrthogonalEdgesFromVertex(Avoid::VertInf*, Avoid::VertInf*)` | 130 | Complex |
| `Avoid::MinimumTerminalSpanningTree::constructInterleaved()` | 501 | Complex |
| `Avoid::MinimumTerminalSpanningTree::commitToBridgingEdge(Avoid::EdgeInf*)` | 239 | Complex |
| `Avoid::MinimumTerminalSpanningTree::drawForest(Avoid::VertInf*, Avoid::VertInf*)` | 89 | Complex |
| `Avoid::delete_vertex::operator()(Avoid::VertInf*)` | 16 | Medium |
| `Avoid::EdgeInf::EdgeInf(Avoid::VertInf*, Avoid::VertInf*, bool)` | 22 | Medium |
| `Avoid::EdgeInf::EdgeInf(Avoid::VertInf*, Avoid::VertInf*, bool)` | 22 | Medium |
| `Avoid::EdgeInf::~EdgeInf()` | 14 | Medium |
| `Avoid::EdgeInf::makeInactive()` | 106 | Complex |
| `Avoid::EdgeInf::~EdgeInf()` | 1 | Trivial/Inline |
| `Avoid::EdgeInf::rotationLessThan(Avoid::VertInf const*, Avoid::EdgeInf const*) const` | 140 | Complex |
| `Avoid::EdgeInf::makeActive()` | 157 | Complex |
| `Avoid::EdgeList::addEdge(Avoid::EdgeInf*)` | 14 | Medium |
| `Avoid::EdgeList::removeEdge(Avoid::EdgeInf*)` | 26 | Medium |
| `Avoid::EdgeInf::setDist(double)` | 24 | Medium |
| `Avoid::EdgeInf::setMtstDist(double)` | 2 | Trivial/Inline |
| `Avoid::EdgeInf::mtstDist() const` | 2 | Trivial/Inline |
| `Avoid::EdgeInf::isHyperedgeSegment() const` | 2 | Trivial/Inline |
| `Avoid::EdgeInf::isDisabled() const` | 2 | Trivial/Inline |
| `Avoid::EdgeInf::setDisabled(bool)` | 2 | Trivial/Inline |
| `Avoid::EdgeInf::setHyperedgeSegment(bool)` | 2 | Trivial/Inline |
| `Avoid::EdgeInf::added()` | 2 | Trivial/Inline |
| `Avoid::EdgeInf::blocker() const` | 2 | Trivial/Inline |
| `Avoid::EdgeInf::alertConns()` | 12 | Medium |
| `Avoid::EdgeInf::addConn(bool*)` | 18 | Medium |
| `Avoid::EdgeInf::addCycleBlocker()` | 2 | Trivial/Inline |
| `Avoid::EdgeInf::addBlocker(int)` | 21 | Medium |
| `Avoid::EdgeInf::ids() const` | 14 | Medium |
| `Avoid::EdgeInf::points() const` | 10 | Medium |
| `Avoid::EdgeInf::db_print()` | 12 | Medium |
| `Avoid::EdgeInf::checkVis()` | 149 | Complex |
| `Avoid::EdgeInf::firstBlocker()` | 169 | Complex |
| `Avoid::EdgeInf::isBetween(Avoid::VertInf*, Avoid::VertInf*)` | 9 | Medium |
| `Avoid::EdgeInf::isOrthogonal() const` | 12 | Medium |
| `Avoid::EdgeInf::isDummyConnection() const` | 23 | Medium |
| `Avoid::EdgeInf::otherVert(Avoid::VertInf const*) const` | 7 | Medium |
| `Avoid::EdgeInf::checkEdgeVisibility(Avoid::VertInf*, Avoid::VertInf*, bool)` | 42 | Complex |
| `Avoid::EdgeInf::existingEdge(Avoid::VertInf*, Avoid::VertInf*)` | 57 | Complex |
| `Avoid::EdgeList::EdgeList(bool)` | 4 | Trivial/Inline |
| `Avoid::EdgeList::EdgeList(bool)` | 4 | Trivial/Inline |
| `Avoid::EdgeList::~EdgeList()` | 9 | Medium |
| `Avoid::EdgeList::clear()` | 14 | Medium |
| `Avoid::EdgeList::~EdgeList()` | 9 | Medium |
| `Avoid::EdgeList::size() const` | 2 | Trivial/Inline |
| `Avoid::EdgeList::begin()` | 2 | Trivial/Inline |
| `Avoid::EdgeList::end()` | 2 | Trivial/Inline |
| `Avoid::Obstacle::Obstacle(Avoid::Router*, Avoid::Polygon, unsigned int)` | 171 | Complex |
| `Avoid::Obstacle::routingPolygon() const` | 13 | Medium |
| `Avoid::Obstacle::~Obstacle()` | 55 | Complex |
| `Avoid::Obstacle::~Obstacle()` | 1 | Trivial/Inline |
| `Avoid::Obstacle::~Obstacle()` | 1 | Trivial/Inline |
| `Avoid::Obstacle::setNewPoly(Avoid::Polygon const&)` | 103 | Complex |
| `Avoid::Obstacle::makeActive()` | 34 | Complex |
| `Avoid::Obstacle::makeInactive()` | 34 | Complex |
| `Avoid::Obstacle::updatePinPolyLineVisibility()` | 26 | Medium |
| `Avoid::Obstacle::possiblePinPoints(unsigned int) const` | 117 | Complex |
| `Avoid::Obstacle::addConnectionPin(Avoid::ShapeConnectionPin*)` | 18 | Medium |
| `Avoid::Obstacle::removeConnectionPin(Avoid::ShapeConnectionPin*)` | 16 | Medium |
| `Avoid::Obstacle::isActive() const` | 2 | Trivial/Inline |
| `Avoid::Obstacle::firstVert()` | 2 | Trivial/Inline |
| `Avoid::Obstacle::lastVert()` | 2 | Trivial/Inline |
| `Avoid::Obstacle::id() const` | 2 | Trivial/Inline |
| `Avoid::Obstacle::polygon() const` | 2 | Trivial/Inline |
| `Avoid::Obstacle::router() const` | 2 | Trivial/Inline |
| `Avoid::Obstacle::routingBox() const` | 13 | Medium |
| `Avoid::Obstacle::shapeCentre()` | 24 | Medium |
| `Avoid::Obstacle::removeFromGraph()` | 20 | Medium |
| `Avoid::Obstacle::getPointVertex(Avoid::Point const&)` | 21 | Medium |
| `Avoid::Obstacle::addFollowingConnEnd(Avoid::ConnEnd*)` | 11 | Medium |
| `Avoid::Obstacle::removeFollowingConnEnd(Avoid::ConnEnd*)` | 10 | Medium |
| `Avoid::Obstacle::attachedConnectors() const` | 49 | Complex |
| `Avoid::HyperedgeTreeNode::HyperedgeTreeNode()` | 19 | Medium |
| `Avoid::HyperedgeTreeNode::HyperedgeTreeNode()` | 1 | Trivial/Inline |
| `Avoid::HyperedgeTreeNode::~HyperedgeTreeNode()` | 19 | Medium |
| `Avoid::HyperedgeTreeNode::~HyperedgeTreeNode()` | 1 | Trivial/Inline |
| `Avoid::HyperedgeTreeNode::outputEdgesExcept(__sFILE*, Avoid::HyperedgeTreeEdge*)` | 32 | Medium |
| `Avoid::HyperedgeTreeEdge::outputNodesExcept(__sFILE*, Avoid::HyperedgeTreeNode*)` | 41 | Complex |
| `Avoid::HyperedgeTreeNode::removeOtherJunctionsFrom(Avoid::HyperedgeTreeEdge*, std::__1::set<Avoid::JunctionRef*, std::__1::less<Avoid::JunctionRef*>, std::__1::allocator<Avoid::JunctionRef*>>&)` | 42 | Complex |
| `Avoid::HyperedgeTreeEdge::removeOtherJunctionsFrom(Avoid::HyperedgeTreeNode*, std::__1::set<Avoid::JunctionRef*, std::__1::less<Avoid::JunctionRef*>, std::__1::allocator<Avoid::JunctionRef*>>&)` | 30 | Medium |
| `Avoid::HyperedgeTreeNode::writeEdgesToConns(Avoid::HyperedgeTreeEdge*, unsigned long)` | 23 | Medium |
| `Avoid::HyperedgeTreeEdge::writeEdgesToConns(Avoid::HyperedgeTreeNode*, unsigned long)` | 211 | Complex |
| `Avoid::HyperedgeTreeNode::addConns(Avoid::HyperedgeTreeEdge*, Avoid::Router*, std::__1::list<Avoid::ConnRef*, std::__1::allocator<Avoid::ConnRef*>>&, Avoid::ConnRef*)` | 72 | Complex |
| `Avoid::HyperedgeTreeEdge::addConns(Avoid::HyperedgeTreeNode*, Avoid::Router*, std::__1::list<Avoid::ConnRef*, std::__1::allocator<Avoid::ConnRef*>>&)` | 78 | Complex |
| `Avoid::HyperedgeTreeNode::updateConnEnds(Avoid::HyperedgeTreeEdge*, bool, std::__1::list<Avoid::ConnRef*, std::__1::allocator<Avoid::ConnRef*>>&)` | 133 | Complex |
| `Avoid::HyperedgeTreeEdge::updateConnEnds(Avoid::HyperedgeTreeNode*, bool, std::__1::list<Avoid::ConnRef*, std::__1::allocator<Avoid::ConnRef*>>&)` | 108 | Complex |
| `Avoid::HyperedgeTreeNode::listJunctionsAndConnectors(Avoid::HyperedgeTreeEdge*, std::__1::list<Avoid::JunctionRef*, std::__1::allocator<Avoid::JunctionRef*>>&, std::__1::list<Avoid::ConnRef*, std::__1::allocator<Avoid::ConnRef*>>&)` | 38 | Complex |
| `Avoid::HyperedgeTreeEdge::listJunctionsAndConnectors(Avoid::HyperedgeTreeNode*, std::__1::list<Avoid::JunctionRef*, std::__1::allocator<Avoid::JunctionRef*>>&, std::__1::list<Avoid::ConnRef*, std::__1::allocator<Avoid::ConnRef*>>&)` | 49 | Complex |
| `Avoid::HyperedgeTreeNode::validateHyperedge(Avoid::HyperedgeTreeEdge const*, unsigned long) const` | 44 | Complex |
| `Avoid::HyperedgeTreeEdge::validateHyperedge(Avoid::HyperedgeTreeNode const*, unsigned long) const` | 10 | Medium |
| `Avoid::HyperedgeTreeNode::deleteEdgesExcept(Avoid::HyperedgeTreeEdge*)` | 25 | Medium |
| `Avoid::HyperedgeTreeEdge::deleteNodesExcept(Avoid::HyperedgeTreeNode*)` | 30 | Medium |
| `Avoid::HyperedgeTreeNode::disconnectEdge(Avoid::HyperedgeTreeEdge*)` | 27 | Medium |
| `Avoid::HyperedgeTreeNode::spliceEdgesFrom(Avoid::HyperedgeTreeNode*)` | 18 | Medium |
| `Avoid::HyperedgeTreeEdge::replaceNode(Avoid::HyperedgeTreeNode*, Avoid::HyperedgeTreeNode*)` | 41 | Complex |
| `Avoid::HyperedgeTreeNode::isImmovable() const` | 25 | Medium |
| `Avoid::HyperedgeTreeEdge::HyperedgeTreeEdge(Avoid::HyperedgeTreeNode*, Avoid::HyperedgeTreeNode*, Avoid::ConnRef*)` | 40 | Complex |
| `Avoid::HyperedgeTreeEdge::HyperedgeTreeEdge(Avoid::HyperedgeTreeNode*, Avoid::HyperedgeTreeNode*, Avoid::ConnRef*)` | 1 | Trivial/Inline |
| `Avoid::HyperedgeTreeEdge::followFrom(Avoid::HyperedgeTreeNode*) const` | 7 | Medium |
| `Avoid::HyperedgeTreeEdge::zeroLength() const` | 4 | Trivial/Inline |
| `Avoid::HyperedgeTreeEdge::hasOrientation(unsigned long) const` | 21 | Medium |
| `Avoid::HyperedgeTreeEdge::splitFromNodeAtPoint(Avoid::HyperedgeTreeNode*, Avoid::Point const&)` | 52 | Complex |
| `Avoid::HyperedgeTreeEdge::disconnectEdge()` | 14 | Medium |
| `Avoid::CmpNodesInDim::CmpNodesInDim(unsigned long)` | 2 | Trivial/Inline |
| `Avoid::CmpNodesInDim::CmpNodesInDim(unsigned long)` | 2 | Trivial/Inline |
| `Avoid::CmpNodesInDim::operator()(Avoid::HyperedgeTreeNode const*, Avoid::HyperedgeTreeNode const*) const` | 40 | Complex |
| `Avoid::HyperedgeRerouter::HyperedgeRerouter()` | 11 | Medium |
| `Avoid::HyperedgeRerouter::HyperedgeRerouter()` | 11 | Medium |
| `Avoid::HyperedgeRerouter::setRouter(Avoid::Router*)` | 2 | Trivial/Inline |
| `Avoid::HyperedgeRerouter::registerHyperedgeForRerouting(std::__1::list<Avoid::ConnEnd, std::__1::allocator<Avoid::ConnEnd>>)` | 63 | Complex |
| `Avoid::HyperedgeRerouter::registerHyperedgeForRerouting(Avoid::JunctionRef*)` | 76 | Complex |
| `Avoid::HyperedgeRerouter::count() const` | 7 | Medium |
| `Avoid::HyperedgeRerouter::newAndDeletedObjectLists(unsigned long) const` | 62 | Complex |
| `Avoid::HyperedgeRerouter::outputInstanceToSVG(__sFILE*)` | 95 | Complex |
| `Avoid::HyperedgeRerouter::findAttachedObjects(unsigned long, Avoid::ConnRef*, Avoid::JunctionRef*, std::__1::set<Avoid::ConnRef*, std::__1::less<Avoid::ConnRef*>, std::__1::allocator<Avoid::ConnRef*>>&)` | 101 | Complex |
| `Avoid::HyperedgeRerouter::findAttachedObjects(unsigned long, Avoid::JunctionRef*, Avoid::ConnRef*, std::__1::set<Avoid::ConnRef*, std::__1::less<Avoid::ConnRef*>, std::__1::allocator<Avoid::ConnRef*>>&)` | 60 | Complex |
| `Avoid::HyperedgeRerouter::calcHyperedgeConnectors()` | 174 | Complex |
| `Avoid::HyperedgeRerouter::performRerouting()` | 192 | Complex |
| `Avoid::Router::Router(unsigned int)` | 157 | Complex |
| `Avoid::ConnRerouteFlagDelegate::ConnRerouteFlagDelegate()` | 3 | Trivial/Inline |
| `Avoid::HyperedgeImprover::~HyperedgeImprover()` | 29 | Medium |
| `Avoid::ConnRerouteFlagDelegate::~ConnRerouteFlagDelegate()` | 9 | Medium |
| `Avoid::Router::Router(unsigned int)` | 1 | Trivial/Inline |
| `Avoid::Router::~Router()` | 117 | Complex |
| `Avoid::Router::destroyOrthogonalVisGraph()` | 37 | Complex |
| `Avoid::Router::~Router()` | 1 | Trivial/Inline |
| `Avoid::Router::~Router()` | 5 | Medium |
| `Avoid::Router::setDebugHandler(Avoid::DebugHandler*)` | 2 | Trivial/Inline |
| `Avoid::Router::debugHandler() const` | 2 | Trivial/Inline |
| `Avoid::Router::shapeContainingPoint(Avoid::Point const&)` | 65 | Complex |
| `Avoid::Router::modifyConnector(Avoid::ConnRef*, unsigned int, Avoid::ConnEnd const&, bool)` | 88 | Complex |
| `Avoid::Router::processTransaction()` | 26 | Medium |
| `Avoid::Router::modifyConnector(Avoid::ConnRef*)` | 42 | Complex |
| `Avoid::Router::modifyConnectionPin(Avoid::ShapeConnectionPin*)` | 42 | Complex |
| `Avoid::Router::removeObjectFromQueuedActions(void const*)` | 35 | Complex |
| `Avoid::Router::addShape(Avoid::ShapeRef*)` | 42 | Complex |
| `Avoid::Router::deleteShape(Avoid::ShapeRef*)` | 78 | Complex |
| `Avoid::Router::deleteConnector(Avoid::ConnRef*)` | 15 | Medium |
| `Avoid::Router::moveShape(Avoid::ShapeRef*, double, double)` | 148 | Complex |
| `Avoid::Router::moveShape(Avoid::ShapeRef*, Avoid::Polygon const&, bool)` | 100 | Complex |
| `Avoid::Router::markAllObstaclesAsMoved()` | 52 | Complex |
| `Avoid::Router::moveJunction(Avoid::JunctionRef*, double, double)` | 68 | Complex |
| `Avoid::Router::setStaticGraphInvalidated(bool)` | 2 | Trivial/Inline |
| `Avoid::Router::regenerateStaticBuiltGraph()` | 16 | Medium |
| `Avoid::Router::transactionUse() const` | 2 | Trivial/Inline |
| `Avoid::Router::setTransactionUse(bool)` | 2 | Trivial/Inline |
| `Avoid::Router::processActions()` | 284 | Complex |
| `Avoid::Router::markPolylineConnectorsNeedingReroutingForDeletedObstacle(Avoid::Obstacle*)` | 201 | Complex |
| `Avoid::Router::adjustContainsWithDel(int)` | 33 | Complex |
| `Avoid::Router::checkAllBlockedEdges(int)` | 36 | Complex |
| `Avoid::Router::checkAllMissingEdges()` | 61 | Complex |
| `Avoid::Router::adjustContainsWithAdd(Avoid::Polygon const&, int)` | 48 | Complex |
| `Avoid::Router::newBlockingShape(Avoid::Polygon const&, int)` | 130 | Complex |
| `Avoid::Router::rerouteAndCallbackConnectors()` | 254 | Complex |
| `Avoid::Router::addJunction(Avoid::JunctionRef*)` | 42 | Complex |
| `Avoid::Router::deleteJunction(Avoid::JunctionRef*)` | 78 | Complex |
| `Avoid::Router::moveJunction(Avoid::JunctionRef*, Avoid::Point const&)` | 78 | Complex |
| `Avoid::Router::addCluster(Avoid::ClusterRef*)` | 20 | Medium |
| `Avoid::Router::adjustClustersWithAdd(Avoid::PolygonInterface const&, int)` | 47 | Complex |
| `Avoid::Router::deleteCluster(Avoid::ClusterRef*)` | 14 | Medium |
| `Avoid::Router::adjustClustersWithDel(int)` | 33 | Complex |
| `Avoid::Router::newObjectId() const` | 3 | Trivial/Inline |
| `Avoid::Router::assignId(unsigned int)` | 18 | Medium |
| `Avoid::Router::objectIdIsUnused(unsigned int) const` | 47 | Complex |
| `Avoid::Router::attachedConns(std::__1::list<unsigned int, std::__1::allocator<unsigned int>>&, unsigned int, unsigned int)` | 48 | Complex |
| `Avoid::Router::attachedShapes(std::__1::list<unsigned int, std::__1::allocator<unsigned int>>&, unsigned int, unsigned int)` | 55 | Complex |
| `Avoid::ConnRerouteFlagDelegate::alertConns()` | 14 | Medium |
| `Avoid::Router::performContinuationCheck(unsigned int, unsigned long, unsigned long)` | 32 | Medium |
| `Avoid::Router::improveCrossings()` | 195 | Complex |
| `Avoid::Router::routingOption(Avoid::RoutingOption) const` | 3 | Trivial/Inline |
| `Avoid::Router::shouldContinueTransactionWithProgress(unsigned int, unsigned int, unsigned int, double)` | 2 | Trivial/Inline |
| `Avoid::Router::routingParameter(Avoid::RoutingParameter) const` | 3 | Trivial/Inline |
| `Avoid::CrossingConnectorsInfo::connsKnownToCross(Avoid::ConnRef*, Avoid::ConnRef*)` | 79 | Complex |
| `Avoid::CrossingConnectorsInfo::addCrossing(Avoid::ConnRef*, Avoid::ConnRef*)` | 39 | Complex |
| `Avoid::CrossingConnectorsInfo::crossingSetsListToRemoveCrossingsFromGroups()` | 199 | Complex |
| `Avoid::Router::generateContains(Avoid::VertInf*)` | 135 | Complex |
| `Avoid::Router::validConnType(Avoid::ConnType) const` | 17 | Medium |
| `Avoid::Router::setRoutingParameter(Avoid::RoutingParameter, double)` | 43 | Complex |
| `Avoid::Router::setRoutingOption(Avoid::RoutingOption, bool)` | 5 | Medium |
| `Avoid::Router::setRoutingPenalty(Avoid::RoutingParameter, double)` | 1 | Trivial/Inline |
| `Avoid::Router::registerSettingsChange()` | 3 | Trivial/Inline |
| `Avoid::Router::hyperedgeRerouter()` | 2 | Trivial/Inline |
| `Avoid::Router::isInCrossingPenaltyReroutingStage() const` | 2 | Trivial/Inline |
| `Avoid::Router::printInfo()` | 180 | Complex |
| `Avoid::Router::existsOrthogonalSegmentOverlap(bool)` | 218 | Complex |
| `Avoid::Router::existsOrthogonalFixedSegmentOverlap(bool)` | 230 | Complex |
| `Avoid::Router::existsOrthogonalTouchingPaths()` | 210 | Complex |
| `Avoid::Router::existsCrossings(bool)` | 218 | Complex |
| `Avoid::Router::existsInvalidOrthogonalPaths()` | 141 | Complex |
| `Avoid::Router::setTopologyAddon(Avoid::TopologyAddonInterface*)` | 28 | Medium |
| `Avoid::Router::improveOrthogonalTopology()` | 5 | Medium |
| `Avoid::Router::outputInstanceToSVG(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 1542 | Complex |
| `Avoid::Router::outputDiagramSVG(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::list<Avoid::LineRep, std::__1::allocator<Avoid::LineRep>>*)` | 344 | Complex |
| `Avoid::Router::outputDiagram(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 34 | Complex |
| `Avoid::Router::outputDiagramText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 257 | Complex |
| `Avoid::Router::newAndDeletedObjectListsFromHyperedgeImprovement() const` | 2 | Trivial/Inline |
| `Avoid::ConnRerouteFlagDelegate::ConnRerouteFlagDelegate()` | 3 | Trivial/Inline |
| `Avoid::ConnRerouteFlagDelegate::~ConnRerouteFlagDelegate()` | 9 | Medium |
| `Avoid::ConnRerouteFlagDelegate::addConn(Avoid::ConnRef*)` | 21 | Medium |
| `Avoid::ConnRerouteFlagDelegate::removeConn(Avoid::ConnRef*)` | 10 | Medium |
| `Avoid::TopologyAddonInterface::~TopologyAddonInterface()` | 1 | Trivial/Inline |
| `Avoid::TopologyAddonInterface::~TopologyAddonInterface()` | 1 | Trivial/Inline |
| `Avoid::TopologyAddonInterface::clone() const` | 10 | Medium |
| `Avoid::TopologyAddonInterface::improveOrthogonalTopology(Avoid::Router*)` | 1 | Trivial/Inline |
| `Avoid::TopologyAddonInterface::outputCode(__sFILE*) const` | 2 | Trivial/Inline |
| `Avoid::TopologyAddonInterface::outputDeletionCode(__sFILE*) const` | 2 | Trivial/Inline |
| `Avoid::HyperedgeRerouter::~HyperedgeRerouter()` | 40 | Complex |
| `Avoid::CrossingConnectorsInfo::groupForCrossingConns(Avoid::ConnRef*, Avoid::ConnRef*)` | 84 | Complex |
| `Avoid::CrossingConnectorsInfo::removeConnectorWithMostCrossings(std::__1::map<Avoid::ConnRef*, std::__1::set<Avoid::ConnRef*, std::__1::less<Avoid::ConnRef*>, std::__1::allocator<Avoid::ConnRef*>>, std::__1::less<Avoid::ConnRef*>, std::__1::allocator<std::__1::pair<Avoid::ConnRef* const, std::__1::set<Avoid::ConnRef*, std::__1::less<Avoid::ConnRef*>, std::__1::allocator<Avoid::ConnRef*>>>>>&)` | 145 | Complex |
| `Avoid::ActionInfo::ActionInfo(Avoid::ActionInfo const&)` | 72 | Complex |
| `Avoid::ConnRef::ConnRef(Avoid::Router*, unsigned int)` | 62 | Complex |
| `Avoid::ConnRef::ConnRef(Avoid::Router*, unsigned int)` | 1 | Trivial/Inline |
| `Avoid::ConnRef::ConnRef(Avoid::Router*, Avoid::ConnEnd const&, Avoid::ConnEnd const&, unsigned int)` | 70 | Complex |
| `Avoid::ConnRef::setEndpoints(Avoid::ConnEnd const&, Avoid::ConnEnd const&)` | 23 | Medium |
| `Avoid::ConnRef::ConnRef(Avoid::Router*, Avoid::ConnEnd const&, Avoid::ConnEnd const&, unsigned int)` | 1 | Trivial/Inline |
| `Avoid::ConnRef::~ConnRef()` | 160 | Complex |
| `Avoid::ConnRef::freeRoutes()` | 10 | Medium |
| `Avoid::ConnRef::makeInactive()` | 20 | Medium |
| `Avoid::ConnRef::~ConnRef()` | 1 | Trivial/Inline |
| `Avoid::ConnRef::routingType() const` | 2 | Trivial/Inline |
| `Avoid::ConnRef::setRoutingType(Avoid::ConnType)` | 21 | Medium |
| `Avoid::ConnRef::makePathInvalid()` | 4 | Trivial/Inline |
| `Avoid::ConnRef::routingCheckpoints() const` | 7 | Medium |
| `Avoid::ConnRef::setRoutingCheckpoints(std::__1::vector<Avoid::Checkpoint, std::__1::allocator<Avoid::Checkpoint>> const&)` | 153 | Complex |
| `Avoid::ConnRef::common_updateEndPoint(unsigned int, Avoid::ConnEnd)` | 143 | Complex |
| `Avoid::ConnRef::makeActive()` | 26 | Medium |
| `Avoid::ConnRef::setEndpoint(unsigned int, Avoid::ConnEnd const&)` | 6 | Medium |
| `Avoid::ConnRef::setSourceEndpoint(Avoid::ConnEnd const&)` | 8 | Medium |
| `Avoid::ConnRef::setDestEndpoint(Avoid::ConnEnd const&)` | 8 | Medium |
| `Avoid::ConnRef::getConnEndForEndpointVertex(Avoid::VertInf*, Avoid::ConnEnd&) const` | 53 | Complex |
| `Avoid::ConnRef::id() const` | 2 | Trivial/Inline |
| `Avoid::ConnRef::updateEndPoint(unsigned int, Avoid::ConnEnd const&)` | 51 | Complex |
| `Avoid::ConnRef::outputCode(__sFILE*) const` | 243 | Complex |
| `Avoid::ConnRef::src() const` | 2 | Trivial/Inline |
| `Avoid::ConnRef::dst() const` | 2 | Trivial/Inline |
| `Avoid::ConnRef::route() const` | 2 | Trivial/Inline |
| `Avoid::ConnRef::endpointAnchors() const` | 12 | Medium |
| `Avoid::ConnRef::endpointConnEnds() const` | 25 | Medium |
| `Avoid::ConnRef::setEndpoint(unsigned int, Avoid::VertID const&, Avoid::Point*)` | 70 | Complex |
| `Avoid::ConnRef::freeActivePins()` | 15 | Medium |
| `Avoid::ConnRef::routeRef()` | 2 | Trivial/Inline |
| `Avoid::ConnRef::set_route(Avoid::Polygon const&)` | 14 | Medium |
| `Avoid::ConnRef::setFixedExistingRoute()` | 5 | Medium |
| `Avoid::ConnRef::setFixedRoute(Avoid::Polygon const&)` | 136 | Complex |
| `Avoid::ConnRef::hasFixedRoute() const` | 3 | Trivial/Inline |
| `Avoid::ConnRef::clearFixedRoute()` | 6 | Medium |
| `Avoid::ConnRef::displayRoute()` | 68 | Complex |
| `Avoid::ConnRef::calcRouteDist()` | 43 | Complex |
| `Avoid::ConnRef::needsRepaint() const` | 3 | Trivial/Inline |
| `Avoid::midpoint(Avoid::Point, Avoid::Point)` | 16 | Medium |
| `Avoid::ConnRef::splitAtSegment(unsigned long)` | 123 | Complex |
| `Avoid::ConnRef::router() const` | 2 | Trivial/Inline |
| `Avoid::ConnRef::start()` | 2 | Trivial/Inline |
| `Avoid::ConnRef::isInitialised() const` | 3 | Trivial/Inline |
| `Avoid::ConnRef::unInitialise()` | 28 | Medium |
| `Avoid::ConnRef::removeFromGraph()` | 17 | Medium |
| `Avoid::ConnRef::setCallback(void (*)(void*), void*)` | 2 | Trivial/Inline |
| `Avoid::ConnRef::performCallback()` | 5 | Medium |
| `Avoid::validateBendPoint(Avoid::VertInf*, Avoid::VertInf*, Avoid::VertInf*)` | 97 | Complex |
| `Avoid::ConnRef::assignConnectionPinVisibility(bool)` | 42 | Complex |
| `Avoid::ConnRef::generatePath()` | 197 | Complex |
| `Avoid::ConnRef::generateStandardPath(std::__1::vector<Avoid::Point, std::__1::allocator<Avoid::Point>>&, std::__1::vector<Avoid::VertInf*, std::__1::allocator<Avoid::VertInf*>>&)` | 203 | Complex |
| `Avoid::ConnRef::generateCheckpointsPath(std::__1::vector<Avoid::Point, std::__1::allocator<Avoid::Point>>&, std::__1::vector<Avoid::VertInf*, std::__1::allocator<Avoid::VertInf*>>&)` | 447 | Complex |
| `Avoid::ConnRef::setHateCrossings(bool)` | 8 | Medium |
| `Avoid::ConnRef::doesHateCrossings() const` | 3 | Trivial/Inline |
| `Avoid::ConnRef::possibleDstPinPoints() const` | 19 | Medium |
| `Avoid::PtOrder::PtOrder()` | 15 | Medium |
| `Avoid::PtOrder::PtOrder()` | 15 | Medium |
| `Avoid::PtOrder::~PtOrder()` | 32 | Medium |
| `Avoid::PtOrder::~PtOrder()` | 1 | Trivial/Inline |
| `Avoid::PtOrder::sortedPoints(unsigned long)` | 24 | Medium |
| `Avoid::PtOrder::sort(unsigned long)` | 248 | Complex |
| `Avoid::PtOrder::positionFor(unsigned long, Avoid::ConnRef const*)` | 34 | Complex |
| `Avoid::PtOrder::insertPoint(unsigned long, std::__1::pair<Avoid::Point*, Avoid::ConnRef*> const&)` | 86 | Complex |
| `Avoid::PtOrder::addPoints(unsigned long, std::__1::pair<Avoid::Point*, Avoid::ConnRef*> const&, std::__1::pair<Avoid::Point*, Avoid::ConnRef*> const&)` | 15 | Medium |
| `Avoid::PtOrder::addOrderedPoints(unsigned long, std::__1::pair<Avoid::Point*, Avoid::ConnRef*> const&, std::__1::pair<Avoid::Point*, Avoid::ConnRef*> const&, bool)` | 38 | Complex |
| `Avoid::splitBranchingSegments(Avoid::Polygon&, bool, Avoid::Polygon&, double)` | 128 | Complex |
| `Avoid::midVertexNumber(Avoid::Point const&, Avoid::Point const&, Avoid::Point const&)` | 49 | Complex |
| `Avoid::ConnectorCrossings::ConnectorCrossings(Avoid::Polygon&, bool, Avoid::Polygon&, Avoid::ConnRef*, Avoid::ConnRef*)` | 8 | Medium |
| `Avoid::ConnectorCrossings::ConnectorCrossings(Avoid::Polygon&, bool, Avoid::Polygon&, Avoid::ConnRef*, Avoid::ConnRef*)` | 8 | Medium |
| `Avoid::ConnectorCrossings::clear()` | 5 | Medium |
| `Avoid::ConnectorCrossings::countForSegment(unsigned long, bool)` | 1038 | Complex |
| `Avoid::posInlineWithConnEndSegs(double, unsigned long, Avoid::Polygon const&, Avoid::Polygon const&)` | 91 | Complex |
| `Avoid::JunctionRef::JunctionRef(Avoid::Router*, Avoid::Point, unsigned int)` | 121 | Complex |
| `Avoid::JunctionRef::makeRectangle(Avoid::Router*, Avoid::Point const&)` | 34 | Complex |
| `Avoid::JunctionRef::JunctionRef(Avoid::Router*, Avoid::Point, unsigned int)` | 1 | Trivial/Inline |
| `Avoid::JunctionRef::~JunctionRef()` | 19 | Medium |
| `Avoid::JunctionRef::~JunctionRef()` | 1 | Trivial/Inline |
| `Avoid::JunctionRef::~JunctionRef()` | 5 | Medium |
| `Avoid::JunctionRef::setPositionFixed(bool)` | 3 | Trivial/Inline |
| `Avoid::JunctionRef::positionFixed() const` | 2 | Trivial/Inline |
| `Avoid::JunctionRef::preferOrthogonalDimension(unsigned long)` | 43 | Complex |
| `Avoid::JunctionRef::position() const` | 5 | Medium |
| `Avoid::JunctionRef::setPosition(Avoid::Point const&)` | 75 | Complex |
| `Avoid::JunctionRef::recommendedPosition() const` | 5 | Medium |
| `Avoid::JunctionRef::setRecommendedPosition(Avoid::Point const&)` | 5 | Medium |
| `Avoid::JunctionRef::outputCode(__sFILE*) const` | 88 | Complex |
| `Avoid::JunctionRef::moveAttachedConns(Avoid::Point const&)` | 64 | Complex |
| `Avoid::JunctionRef::removeJunctionAndMergeConnectors()` | 55 | Complex |
| `Avoid::VertID::VertID(unsigned int, unsigned short, unsigned short)` | 4 | Trivial/Inline |
| `Avoid::VertID::VertID()` | 1 | Trivial/Inline |
| `Avoid::VertID::VertID()` | 1 | Trivial/Inline |
| `Avoid::VertID::VertID(unsigned int, unsigned short, unsigned short)` | 4 | Trivial/Inline |
| `Avoid::VertID::VertID(Avoid::VertID const&)` | 5 | Medium |
| `Avoid::VertID::VertID(Avoid::VertID const&)` | 5 | Medium |
| `Avoid::VertID::operator=(Avoid::VertID const&)` | 5 | Medium |
| `Avoid::VertID::operator==(Avoid::VertID const&) const` | 11 | Medium |
| `Avoid::VertID::operator!=(Avoid::VertID const&) const` | 11 | Medium |
| `Avoid::VertID::operator<(Avoid::VertID const&) const` | 13 | Medium |
| `Avoid::VertID::operator+(int const&) const` | 9 | Medium |
| `Avoid::VertID::operator-(int const&) const` | 9 | Medium |
| `Avoid::VertID::operator++(int)` | 4 | Trivial/Inline |
| `Avoid::VertID::print(__sFILE*) const` | 16 | Medium |
| `Avoid::VertID::db_print() const` | 1 | Trivial/Inline |
| `Avoid::operator<<(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, Avoid::VertID const&)` | 28 | Medium |
| `Avoid::VertInf::VertInf(Avoid::Router*, Avoid::VertID const&, Avoid::Point const&, bool)` | 49 | Complex |
| `Avoid::VertInfList::addVertex(Avoid::VertInf*)` | 31 | Medium |
| `Avoid::VertInf::VertInf(Avoid::Router*, Avoid::VertID const&, Avoid::Point const&, bool)` | 1 | Trivial/Inline |
| `Avoid::VertInf::~VertInf()` | 18 | Medium |
| `Avoid::VertInf::~VertInf()` | 1 | Trivial/Inline |
| `Avoid::VertInf::hasNeighbour(Avoid::VertInf*, bool) const` | 27 | Medium |
| `Avoid::VertInf::Reset(Avoid::VertID const&, Avoid::Point const&)` | 11 | Medium |
| `Avoid::VertInf::Reset(Avoid::Point const&)` | 7 | Medium |
| `Avoid::VertInf::orphaned()` | 10 | Medium |
| `Avoid::VertInf::removeFromGraph(bool)` | 41 | Complex |
| `Avoid::VertInf::orphan()` | 29 | Medium |
| `Avoid::VertInf::directionFrom(Avoid::VertInf const*) const` | 34 | Complex |
| `Avoid::VertInf::setVisibleDirections(unsigned int)` | 48 | Complex |
| `Avoid::VertInf::pathLeadsBackTo(Avoid::VertInf const*) const` | 18 | Medium |
| `Avoid::VertInf::makeTreeRootPointer(Avoid::VertInf*)` | 12 | Medium |
| `Avoid::VertInf::treeRoot() const` | 6 | Medium |
| `Avoid::VertInf::treeRootPointer() const` | 2 | Trivial/Inline |
| `Avoid::VertInf::clearTreeRootPointer()` | 2 | Trivial/Inline |
| `Avoid::VertInf::setTreeRootPointer(Avoid::VertInf**)` | 2 | Trivial/Inline |
| `Avoid::VertInf::setSPTFRoot(Avoid::VertInf*)` | 2 | Trivial/Inline |
| `Avoid::VertInf::sptfRoot() const` | 2 | Trivial/Inline |
| `Avoid::directVis(Avoid::VertInf*, Avoid::VertInf*)` | 117 | Complex |
| `Avoid::VertInfList::end()` | 2 | Trivial/Inline |
| `Avoid::VertInfList::shapesBegin()` | 2 | Trivial/Inline |
| `Avoid::VertInfList::VertInfList()` | 4 | Trivial/Inline |
| `Avoid::VertInfList::VertInfList()` | 4 | Trivial/Inline |
| `Avoid::VertInfList::removeVertex(Avoid::VertInf*)` | 68 | Complex |
| `Avoid::VertInfList::getVertexByID(Avoid::VertID const&)` | 23 | Medium |
| `Avoid::VertInfList::connsBegin()` | 6 | Medium |
| `Avoid::VertInfList::getVertexByPos(Avoid::Point const&)` | 16 | Medium |
| `Avoid::VertInfList::connsSize() const` | 2 | Trivial/Inline |
| `Avoid::VertInfList::shapesSize() const` | 2 | Trivial/Inline |
| `Avoid::Polygon::Polygon(Avoid::PolygonInterface const&) (.cold.1)` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Avoid::Router::outputInstanceToSVG(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)`

- **符号原名**：`__ZN5Avoid6Router19outputInstanceToSVGENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1542 行

```asm
0000000000796d80	sub	sp, sp, #0x170
0000000000796d84	stp	d13, d12, [sp, #0xe0]
0000000000796d88	stp	d11, d10, [sp, #0xf0]
0000000000796d8c	stp	d9, d8, [sp, #0x100]
0000000000796d90	stp	x28, x27, [sp, #0x110]
0000000000796d94	stp	x26, x25, [sp, #0x120]
0000000000796d98	stp	x24, x23, [sp, #0x130]
0000000000796d9c	stp	x22, x21, [sp, #0x140]
0000000000796da0	stp	x20, x19, [sp, #0x150]
0000000000796da4	stp	x29, x30, [sp, #0x160]
0000000000796da8	add	x29, sp, #0x160
0000000000796dac	str	x0, [sp, #0x48]
0000000000796db0	stp	xzr, xzr, [x29, #-0xa0]
0000000000796db4	stur	xzr, [x29, #-0x90]
0000000000796db8	ldrsb	w8, [x1, #0x17]
0000000000796dbc	tbnz	w8, #0x1f, 0x796dd4
0000000000796dc0	and	x8, x8, #0xff
0000000000796dc4	cbz	x8, 0x796ddc
0000000000796dc8	sub	x0, x29, #0xa0
0000000000796dcc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000796dd0	b	0x796dec
0000000000796dd4	ldr	x8, [x1, #0x8]
0000000000796dd8	cbnz	x8, 0x796dc8
0000000000796ddc	adrp	x1, 443 ; 0x951000
0000000000796de0	add	x1, x1, #0xc5d ; literal pool for: "libavoid-debug"
0000000000796de4	sub	x0, x29, #0xa0
0000000000796de8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000796dec	adrp	x1, 443 ; 0x951000
0000000000796df0	add	x1, x1, #0xc6c ; literal pool for: ".svg"
0000000000796df4	sub	x19, x29, #0xa0
0000000000796df8	sub	x0, x29, #0xa0
0000000000796dfc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000796e00	ldursb	w8, [x29, #-0x89]
0000000000796e04	ldur	x9, [x29, #-0xa0]
0000000000796e08	cmp	w8, #0x0
0000000000796e0c	csel	x0, x9, x19, lt
0000000000796e10	adrp	x1, 391 ; 0x91d000
0000000000796e14	add	x1, x1, #0x3e8 ; literal pool for: "w"
0000000000796e18	bl	0x889538 ; symbol stub for: _fopen
0000000000796e1c	mov	x19, x0
0000000000796e20	cbz	x0, 0x798460
0000000000796e24	ldr	x8, [sp, #0x48]
0000000000796e28	add	x0, x8, #0xc8
0000000000796e2c	bl	__ZN5Avoid11VertInfList10connsBeginEv
0000000000796e30	mov	x8, x0
0000000000796e34	adrp	x9, 471 ; 0x96d000
0000000000796e38	adrp	x10, 471 ; 0x96d000
0000000000796e3c	cbz	x0, 0x796ea8
0000000000796e40	ldr	d4, [x10, #0x4c8]
0000000000796e44	ldr	d5, [x9, #0x4c0]
0000000000796e48	fmov	d3, d5
0000000000796e4c	fmov	d1, d5
0000000000796e50	fmov	d2, d4
0000000000796e54	fmov	d0, d4
0000000000796e58	ldp	d6, d7, [x8, #0x10]
0000000000796e5c	fmin	d6, d6, d5
0000000000796e60	fmax	d6, d6, d4
0000000000796e64	fmin	d7, d7, d5
0000000000796e68	fmax	d7, d7, d4
0000000000796e6c	fcmp	d6, d3
0000000000796e70	fccmp	d6, d4, #0x4, mi
0000000000796e74	fcsel	d3, d6, d3, gt
0000000000796e78	fcmp	d2, d6
0000000000796e7c	fccmp	d6, d5, #0x0, mi
0000000000796e80	fcsel	d2, d6, d2, mi
0000000000796e84	fcmp	d7, d1
0000000000796e88	fccmp	d7, d4, #0x4, mi
0000000000796e8c	fcsel	d1, d7, d1, gt
0000000000796e90	fcmp	d0, d7
0000000000796e94	fccmp	d7, d5, #0x0, mi
0000000000796e98	fcsel	d0, d7, d0, mi
0000000000796e9c	ldr	x8, [x8, #0x30]
0000000000796ea0	cbnz	x8, 0x796e58
0000000000796ea4	b	0x796eb8
0000000000796ea8	ldr	d1, [x9, #0x4c0]
0000000000796eac	ldr	d0, [x10, #0x4c8]
0000000000796eb0	fmov	d2, d0
0000000000796eb4	fmov	d3, d1
0000000000796eb8	fmov	d4, #-8.00000000
0000000000796ebc	fadd	d8, d3, d4
0000000000796ec0	fadd	d9, d1, d4
0000000000796ec4	fmov	d1, #8.00000000
0000000000796ec8	fadd	d10, d2, d1
0000000000796ecc	fadd	d11, d0, d1
0000000000796ed0	adrp	x0, 443 ; 0x951000
0000000000796ed4	add	x0, x0, #0xc71 ; literal pool for: "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
0000000000796ed8	mov	w1, #0x27
0000000000796edc	mov	w2, #0x1
0000000000796ee0	mov	x3, x19
0000000000796ee4	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000796ee8	fsub	d0, d10, d8
0000000000796eec	fsub	d1, d11, d9
0000000000796ef0	stp	d0, d1, [sp, #0x10]
0000000000796ef4	stp	d8, d9, [sp]
0000000000796ef8	adrp	x1, 443 ; 0x951000
0000000000796efc	add	x1, x1, #0xc99 ; literal pool for: "<svg xmlns:inkscape=\"http://www.inkscape.org/namespaces/inkscape\" xmlns=\"http://www.w3.org/2000/svg\" width=\"100%%\" height=\"100%%\" viewBox=\"%g %g %g %g\">\n"
0000000000796f00	mov	x0, x19
0000000000796f04	bl	0x889544 ; symbol stub for: _fprintf
0000000000796f08	adrp	x0, 443 ; 0x951000
0000000000796f0c	add	x0, x0, #0xd33 ; literal pool for: "<!-- Source code to generate this instance:\n"
0000000000796f10	mov	w1, #0x2c
0000000000796f14	mov	w2, #0x1
0000000000796f18	mov	x3, x19
0000000000796f1c	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000796f20	adrp	x0, 443 ; 0x951000
0000000000796f24	add	x0, x0, #0xd60 ; literal pool for: "#include \"libavoid/libavoid.h\"\n"
0000000000796f28	mov	w1, #0x1f
0000000000796f2c	mov	w2, #0x1
0000000000796f30	mov	x3, x19
0000000000796f34	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000796f38	ldr	x8, [sp, #0x48]
0000000000796f3c	ldr	x0, [x8, #0x278]
0000000000796f40	ldr	x8, [x0]
0000000000796f44	ldr	x8, [x8, #0x20]
0000000000796f48	mov	x1, #0x0
0000000000796f4c	blr	x8
0000000000796f50	cbz	w0, 0x796f9c
0000000000796f54	adrp	x0, 443 ; 0x951000
0000000000796f58	add	x0, x0, #0xd80 ; literal pool for: "#include \"libcola/cola.h\"\n"
0000000000796f5c	mov	w1, #0x1a
0000000000796f60	mov	w2, #0x1
0000000000796f64	mov	x3, x19
0000000000796f68	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000796f6c	adrp	x0, 443 ; 0x951000
0000000000796f70	add	x0, x0, #0xd9b ; literal pool for: "#include \"libtopology/orthogonal_topology.h\"\n"
0000000000796f74	mov	w1, #0x2d
0000000000796f78	mov	w2, #0x1
0000000000796f7c	mov	x3, x19
0000000000796f80	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000796f84	adrp	x0, 443 ; 0x951000
0000000000796f88	add	x0, x0, #0xdc9 ; literal pool for: "using namespace cola;\n"
0000000000796f8c	mov	w1, #0x16
0000000000796f90	mov	w2, #0x1
0000000000796f94	mov	x3, x19
0000000000796f98	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000796f9c	adrp	x0, 443 ; 0x951000
0000000000796fa0	add	x0, x0, #0xde0 ; literal pool for: "using namespace Avoid;\n"
0000000000796fa4	mov	w1, #0x17
0000000000796fa8	mov	w2, #0x1
0000000000796fac	mov	x3, x19
0000000000796fb0	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000796fb4	adrp	x0, 443 ; 0x951000
0000000000796fb8	add	x0, x0, #0xdf8 ; literal pool for: "int main(void) {\n"
0000000000796fbc	mov	w1, #0x11
0000000000796fc0	mov	w2, #0x1
0000000000796fc4	mov	x3, x19
0000000000796fc8	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000796fcc	adrp	x0, 443 ; 0x951000
0000000000796fd0	add	x0, x0, #0xe0a ; literal pool for: "    Router *router = new Router("
0000000000796fd4	mov	w1, #0x20
0000000000796fd8	mov	w2, #0x1
0000000000796fdc	mov	x3, x19
0000000000796fe0	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000796fe4	ldr	x20, [sp, #0x48]
0000000000796fe8	ldrb	w8, [x20, #0x280]
0000000000796fec	cbz	w8, 0x797030
0000000000796ff0	adrp	x0, 443 ; 0x951000
0000000000796ff4	add	x0, x0, #0xe2b ; literal pool for: "PolyLineRouting"
0000000000796ff8	mov	w1, #0xf
0000000000796ffc	mov	w2, #0x1
0000000000797000	mov	x3, x19
0000000000797004	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000797008	ldrb	w8, [x20, #0x280]
000000000079700c	cbz	w8, 0x797030
0000000000797010	ldrb	w8, [x20, #0x281]
0000000000797014	cbz	w8, 0x797030
0000000000797018	adrp	x0, 442 ; 0x951000
000000000079701c	add	x0, x0, #0xe3b ; literal pool for: " | "
0000000000797020	mov	w1, #0x3
0000000000797024	mov	w2, #0x1
0000000000797028	mov	x3, x19
000000000079702c	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000797030	ldrb	w8, [x20, #0x281]
0000000000797034	cbz	w8, 0x797050
0000000000797038	adrp	x0, 442 ; 0x951000
000000000079703c	add	x0, x0, #0xe3f ; literal pool for: "OrthogonalRouting"
0000000000797040	mov	w1, #0x11
0000000000797044	mov	w2, #0x1
0000000000797048	mov	x3, x19
000000000079704c	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000797050	adrp	x0, 442 ; 0x951000
0000000000797054	add	x0, x0, #0xe51 ; literal pool for: ");\n"
0000000000797058	mov	w1, #0x3
000000000079705c	mov	w2, #0x1
0000000000797060	mov	x3, x19
0000000000797064	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000797068	mov	x20, #0x0
000000000079706c	ldr	x8, [sp, #0x48]
0000000000797070	add	x22, x8, #0x138
0000000000797074	adrp	x21, 442 ; 0x951000
0000000000797078	add	x21, x21, #0xe55 ; literal pool for: "    router->setRoutingParameter((RoutingParameter)%lu, %g);\n"
000000000079707c	ldr	d0, [x22, x20, lsl #3]
0000000000797080	str	d0, [sp, #0x8]
0000000000797084	str	x20, [sp]
0000000000797088	mov	x0, x19
000000000079708c	mov	x1, x21
0000000000797090	bl	0x889544 ; symbol stub for: _fprintf
0000000000797094	add	x20, x20, #0x1
0000000000797098	cmp	x20, #0x9
000000000079709c	b.ne	0x79707c
00000000007970a0	mov	x20, #0x0
00000000007970a4	ldr	x8, [sp, #0x48]
00000000007970a8	add	x22, x8, #0x180
00000000007970ac	adrp	x23, 383 ; 0x916000
00000000007970b0	add	x23, x23, #0x22d ; literal pool for: "true"
00000000007970b4	adrp	x24, 399 ; 0x926000
00000000007970b8	add	x24, x24, #0xde3 ; literal pool for: "false"
00000000007970bc	adrp	x21, 442 ; 0x951000
00000000007970c0	add	x21, x21, #0xe92 ; literal pool for: "    router->setRoutingOption((RoutingOption)%lu, %s);\n"
00000000007970c4	ldrb	w8, [x22, x20]
00000000007970c8	cmp	w8, #0x0
00000000007970cc	csel	x8, x24, x23, eq
00000000007970d0	stp	x20, x8, [sp]
00000000007970d4	mov	x0, x19
00000000007970d8	mov	x1, x21
00000000007970dc	bl	0x889544 ; symbol stub for: _fprintf
00000000007970e0	add	x20, x20, #0x1
00000000007970e4	cmp	x20, #0x7
00000000007970e8	b.ne	0x7970c4
00000000007970ec	adrp	x0, 442 ; 0x951000
00000000007970f0	add	x0, x0, #0xec9 ; literal pool for: "    Polygon polygon;\n"
00000000007970f4	mov	w1, #0x15
00000000007970f8	mov	w2, #0x1
00000000007970fc	mov	x3, x19
0000000000797100	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000797104	adrp	x0, 442 ; 0x951000
0000000000797108	add	x0, x0, #0xedf ; literal pool for: "    ConnRef *connRef = nullptr;\n"
000000000079710c	mov	w1, #0x20
0000000000797110	mov	w2, #0x1
0000000000797114	mov	x3, x19
0000000000797118	bl	0x8895b0 ; symbol stub for: _fwrite
000000000079711c	adrp	x0, 442 ; 0x951000
0000000000797120	add	x0, x0, #0xf00 ; literal pool for: "    ConnEnd srcPt;\n"
0000000000797124	mov	w1, #0x13
0000000000797128	mov	w2, #0x1
000000000079712c	mov	x3, x19
0000000000797130	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000797134	adrp	x0, 442 ; 0x951000
0000000000797138	add	x0, x0, #0xf14 ; literal pool for: "    ConnEnd dstPt;\n"
000000000079713c	mov	w1, #0x13
0000000000797140	mov	w2, #0x1
0000000000797144	mov	x3, x19
0000000000797148	bl	0x8895b0 ; symbol stub for: _fwrite
000000000079714c	adrp	x0, 442 ; 0x951000
0000000000797150	add	x0, x0, #0xf28 ; literal pool for: "    ConnEnd heConnPt;\n"
0000000000797154	mov	w1, #0x16
0000000000797158	mov	w2, #0x1
000000000079715c	mov	x3, x19
0000000000797160	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000797164	adrp	x0, 442 ; 0x951000
; ... (truncated 1292 instructions)
```

### `Avoid::ImproveOrthogonalRoutes::nudgeOrthogonalRoutes(unsigned long, bool)`

- **符号原名**：`__ZN5Avoid23ImproveOrthogonalRoutes21nudgeOrthogonalRoutesEmb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1289 行

```asm
00000000007731e4	stp	d15, d14, [sp, #-0xa0]!
00000000007731e8	stp	d13, d12, [sp, #0x10]
00000000007731ec	stp	d11, d10, [sp, #0x20]
00000000007731f0	stp	d9, d8, [sp, #0x30]
00000000007731f4	stp	x28, x27, [sp, #0x40]
00000000007731f8	stp	x26, x25, [sp, #0x50]
00000000007731fc	stp	x24, x23, [sp, #0x60]
0000000000773200	stp	x22, x21, [sp, #0x70]
0000000000773204	stp	x20, x19, [sp, #0x80]
0000000000773208	stp	x29, x30, [sp, #0x90]
000000000077320c	add	x29, sp, #0x90
0000000000773210	sub	sp, sp, #0x1c0
0000000000773214	str	w2, [sp, #0x6c]
0000000000773218	mov	x20, x1
000000000077321c	mov	x21, x0
0000000000773220	ldr	x0, [x0]
0000000000773224	mov	w1, #0x0
0000000000773228	bl	__ZNK5Avoid6Router13routingOptionENS_13RoutingOptionE
000000000077322c	mov	x23, x0
0000000000773230	ldr	x0, [x21]
0000000000773234	mov	w19, #0x6
0000000000773238	mov	w1, #0x6
000000000077323c	bl	__ZNK5Avoid6Router13routingOptionENS_13RoutingOptionE
0000000000773240	str	w0, [sp, #0x68]
0000000000773244	ldr	x0, [x21]
0000000000773248	mov	w1, #0x7
000000000077324c	bl	__ZNK5Avoid6Router16routingParameterENS_16RoutingParameterE
0000000000773250	ldr	x8, [x21, #0x48]
0000000000773254	sub	x27, x29, #0xb8
0000000000773258	stp	x27, x27, [x29, #-0xb8]
000000000077325c	stur	xzr, [x29, #-0xa8]
0000000000773260	str	x8, [sp, #0x18]
0000000000773264	cbz	x8, 0x774428
0000000000773268	fmov	d8, d0
000000000077326c	add	x8, x21, #0x38
0000000000773270	str	x8, [sp, #0x60]
0000000000773274	cmp	x20, #0x0
0000000000773278	cinc	w8, w19, ne
000000000077327c	str	w8, [sp, #0x14]
0000000000773280	add	x8, x21, #0x40
0000000000773284	str	x8, [sp, #0x48]
0000000000773288	add	x8, x21, #0x8
000000000077328c	str	x8, [sp, #0x8]
0000000000773290	sub	x9, x29, #0x100
0000000000773294	fmov	d0, #10.00000000
0000000000773298	movi	d10, #0000000000000000
000000000077329c	adrp	x8, 492 ; 0x95f000
00000000007732a0	ldr	d11, [x8, #0x3e0]
00000000007732a4	adrp	x8, 485 ; 0x958000
00000000007732a8	ldr	d12, [x8, #0x5e0]
00000000007732ac	add	x8, x9, #0x10
00000000007732b0	str	x8, [sp, #0x38]
00000000007732b4	adrp	x8, 506 ; 0x96d000
00000000007732b8	ldr	d13, [x8, #0x4c8]
00000000007732bc	add	x8, sp, #0x138
00000000007732c0	adrp	x9, 506 ; 0x96d000
00000000007732c4	ldr	q1, [x9, #0x4e0]
00000000007732c8	str	q1, [sp, #0x20]
00000000007732cc	add	x8, x8, #0x10
00000000007732d0	str	x8, [sp, #0x58]
00000000007732d4	add	x8, sp, #0x120
00000000007732d8	add	x8, x8, #0x10
00000000007732dc	str	x8, [sp, #0x40]
00000000007732e0	adrp	x8, 506 ; 0x96d000
00000000007732e4	ldr	d14, [x8, #0x4c0]
00000000007732e8	eor	w8, w23, #0x1
00000000007732ec	str	w8, [sp, #0x4]
00000000007732f0	ldr	w8, [sp, #0x6c]
00000000007732f4	eor	w8, w8, #0x1
00000000007732f8	str	w8, [sp, #0x10]
00000000007732fc	sub	x22, x29, #0xe8
0000000000773300	ldr	x8, [sp, #0x18]
0000000000773304	fdiv	d15, d8, d0
0000000000773308	str	x21, [sp, #0x50]
000000000077330c	ldr	x3, [sp, #0x18]
0000000000773310	sub	x2, x3, x8
0000000000773314	ldr	x0, [x21]
0000000000773318	ldr	w1, [sp, #0x14]
000000000077331c	bl	__ZN5Avoid6Router24performContinuationCheckEjmm
0000000000773320	ldr	x8, [sp, #0x48]
0000000000773324	ldr	x8, [x8]
0000000000773328	ldr	x19, [x8, #0x10]
000000000077332c	sub	x0, x29, #0xb8
0000000000773330	bl	__ZNSt3__110__list_impIPN5Avoid12ShiftSegmentENS_9allocatorIS3_EEE5clearEv
0000000000773334	mov	w0, #0x18
0000000000773338	bl	0x889298 ; symbol stub for: __Znwm
000000000077333c	stp	x27, x19, [x0, #0x8]
0000000000773340	ldur	x8, [x29, #-0xb8]
0000000000773344	str	x8, [x0]
0000000000773348	str	x0, [x8, #0x8]
000000000077334c	ldur	x8, [x29, #-0xa8]
0000000000773350	add	x8, x8, #0x1
0000000000773354	stur	x0, [x29, #-0xb8]
0000000000773358	stur	x8, [x29, #-0xa8]
000000000077335c	ldr	x0, [x21, #0x40]
0000000000773360	ldp	x9, x8, [x0]
0000000000773364	str	x8, [x9, #0x8]
0000000000773368	ldr	x8, [x0, #0x8]
000000000077336c	str	x9, [x8]
0000000000773370	ldr	x8, [x21, #0x48]
0000000000773374	sub	x8, x8, #0x1
0000000000773378	str	x8, [x21, #0x48]
000000000077337c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000773380	ldr	x23, [x21, #0x40]
0000000000773384	ldr	x8, [sp, #0x60]
0000000000773388	cmp	x23, x8
000000000077338c	b.eq	0x773424
0000000000773390	ldur	x19, [x29, #-0xb0]
0000000000773394	cmp	x19, x27
0000000000773398	b.eq	0x7733c0
000000000077339c	ldr	x0, [x23, #0x10]
00000000007733a0	ldr	x1, [x19, #0x10]
00000000007733a4	ldr	x8, [x0]
00000000007733a8	ldr	x8, [x8, #0x30]
00000000007733ac	mov	x2, x20
00000000007733b0	blr	x8
00000000007733b4	tbnz	w0, #0x0, 0x7733c8
00000000007733b8	ldr	x19, [x19, #0x8]
00000000007733bc	b	0x773394
00000000007733c0	add	x8, x23, #0x8
00000000007733c4	b	0x77341c
00000000007733c8	mov	w0, #0x18
00000000007733cc	bl	0x889298 ; symbol stub for: __Znwm
00000000007733d0	ldr	x8, [x23, #0x10]
00000000007733d4	stp	x27, x8, [x0, #0x8]
00000000007733d8	ldur	x8, [x29, #-0xb8]
00000000007733dc	str	x8, [x0]
00000000007733e0	str	x0, [x8, #0x8]
00000000007733e4	ldur	x8, [x29, #-0xa8]
00000000007733e8	add	x8, x8, #0x1
00000000007733ec	stur	x0, [x29, #-0xb8]
00000000007733f0	stur	x8, [x29, #-0xa8]
00000000007733f4	ldp	x9, x8, [x23]
00000000007733f8	str	x8, [x9, #0x8]
00000000007733fc	ldr	x8, [x23, #0x8]
0000000000773400	str	x9, [x8]
0000000000773404	ldr	x8, [x21, #0x48]
0000000000773408	sub	x8, x8, #0x1
000000000077340c	str	x8, [x21, #0x48]
0000000000773410	mov	x0, x23
0000000000773414	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000773418	ldr	x8, [sp, #0x48]
000000000077341c	ldr	x23, [x8]
0000000000773420	b	0x773384
0000000000773424	ldr	w8, [sp, #0x6c]
0000000000773428	tbnz	w8, #0x0, 0x773690
000000000077342c	ldr	x8, [sp, #0x8]
0000000000773430	stp	x8, x20, [x29, #-0xe8]
0000000000773434	sub	x0, x29, #0xd0
0000000000773438	sub	x1, x29, #0xb8
000000000077343c	bl	__ZNSt3__14listIPN5Avoid12ShiftSegmentENS_9allocatorIS3_EEEC2ERKS6_
0000000000773440	ldur	x19, [x29, #-0xc8]
0000000000773444	sub	x21, x29, #0xd0
0000000000773448	cmp	x19, x21
000000000077344c	cset	w8, eq
0000000000773450	ldr	w9, [sp, #0x4]
0000000000773454	orr	w8, w9, w8
0000000000773458	tbnz	w8, #0x0, 0x773500
000000000077345c	cmp	x19, x21
0000000000773460	b.eq	0x7734f4
0000000000773464	mov	x23, x19
0000000000773468	cmp	x19, x23
000000000077346c	b.eq	0x7734e8
0000000000773470	ldr	x25, [x19, #0x10]
0000000000773474	ldr	x24, [x23, #0x10]
0000000000773478	cmp	x25, #0x0
000000000077347c	ccmp	x24, #0x0, #0x4, ne
0000000000773480	b.eq	0x7734e8
0000000000773484	ldur	x2, [x29, #-0xe0]
0000000000773488	mov	x0, x25
000000000077348c	mov	x1, x24
0000000000773490	bl	__ZNK5Avoid19NudgingShiftSegment15shouldAlignWithEPKNS_12ShiftSegmentEm
0000000000773494	cbz	w0, 0x7734e8
0000000000773498	ldur	x2, [x29, #-0xe0]
000000000077349c	mov	x0, x25
00000000007734a0	mov	x1, x24
00000000007734a4	bl	__ZN5Avoid19NudgingShiftSegment9mergeWithEPKNS_12ShiftSegmentEm
00000000007734a8	ldr	x8, [x24]
00000000007734ac	ldr	x8, [x8, #0x8]
00000000007734b0	mov	x0, x24
00000000007734b4	blr	x8
00000000007734b8	ldp	x8, x21, [x23]
00000000007734bc	str	x21, [x8, #0x8]
00000000007734c0	ldr	x9, [x23, #0x8]
00000000007734c4	str	x8, [x9]
00000000007734c8	ldur	x8, [x29, #-0xc0]
00000000007734cc	sub	x8, x8, #0x1
00000000007734d0	stur	x8, [x29, #-0xc0]
00000000007734d4	mov	x0, x23
00000000007734d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007734dc	mov	x23, x21
00000000007734e0	sub	x21, x29, #0xd0
00000000007734e4	b	0x7734ec
00000000007734e8	ldr	x23, [x23, #0x8]
00000000007734ec	cmp	x23, x21
00000000007734f0	b.ne	0x773468
00000000007734f4	ldr	x19, [x19, #0x8]
00000000007734f8	cmp	x19, x21
00000000007734fc	b.ne	0x77345c
0000000000773500	add	x8, sp, #0x70
0000000000773504	stp	x8, x8, [sp, #0x70]
0000000000773508	add	x28, sp, #0x70
000000000077350c	str	xzr, [sp, #0x80]
0000000000773510	ldur	x21, [x29, #-0xc0]
0000000000773514	cbz	x21, 0x773630
0000000000773518	mov	x19, #0x0
000000000077351c	mov	x8, x21
0000000000773520	ldur	x0, [x29, #-0xc8]
0000000000773524	ldp	x9, x23, [x0, #0x8]
0000000000773528	ldr	x10, [x0]
000000000077352c	str	x9, [x10, #0x8]
0000000000773530	ldr	x9, [x0, #0x8]
0000000000773534	str	x10, [x9]
0000000000773538	sub	x8, x8, #0x1
000000000077353c	stur	x8, [x29, #-0xc0]
0000000000773540	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000773544	ldr	x24, [sp, #0x78]
0000000000773548	cmp	x24, x28
000000000077354c	b.eq	0x7735f0
0000000000773550	mov	w25, #0x1
0000000000773554	sturb	wzr, [x29, #-0x100]
0000000000773558	ldr	x2, [x24, #0x10]
000000000077355c	sub	x0, x29, #0xe8
0000000000773560	sub	x3, x29, #0x100
0000000000773564	mov	x1, x23
0000000000773568	bl	__ZNK5Avoid12CmpLineOrderclEPKNS_12ShiftSegmentES3_Pb
000000000077356c	ldurb	w8, [x29, #-0x100]
0000000000773570	cmp	w8, #0x0
0000000000773574	cset	w9, ne
0000000000773578	and	w25, w25, w9
000000000077357c	cbz	w8, 0x773588
0000000000773580	eor	w8, w0, #0x1
0000000000773584	tbz	w8, #0x0, 0x77359c
0000000000773588	ldr	x24, [x24, #0x8]
000000000077358c	add	x8, sp, #0x70
0000000000773590	cmp	x24, x8
0000000000773594	b.ne	0x773554
0000000000773598	add	x24, sp, #0x70
000000000077359c	ldr	x26, [sp, #0x80]
00000000007735a0	cmp	x26, #0x0
00000000007735a4	cset	w8, eq
00000000007735a8	orr	w8, w8, w25
00000000007735ac	cmp	w8, #0x1
00000000007735b0	ccmp	x19, x21, #0x2, ne
00000000007735b4	b.hs	0x7735f8
00000000007735b8	mov	w0, #0x18
00000000007735bc	bl	0x889298 ; symbol stub for: __Znwm
00000000007735c0	ldur	x8, [x29, #-0xd0]
00000000007735c4	sub	x9, x29, #0xd0
00000000007735c8	stp	x9, x23, [x0, #0x8]
; ... (truncated 1039 instructions)
```

### `Avoid::AStarPathPrivate::search(Avoid::ConnRef*, Avoid::VertInf*, Avoid::VertInf*, Avoid::VertInf*)`

- **符号原名**：`__ZN5Avoid16AStarPathPrivate6searchEPNS_7ConnRefEPNS_7VertInfES4_S4_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1216 行

```asm
000000000077a10c	sub	sp, sp, #0x1a0
000000000077a110	stp	d13, d12, [sp, #0x110]
000000000077a114	stp	d11, d10, [sp, #0x120]
000000000077a118	stp	d9, d8, [sp, #0x130]
000000000077a11c	stp	x28, x27, [sp, #0x140]
000000000077a120	stp	x26, x25, [sp, #0x150]
000000000077a124	stp	x24, x23, [sp, #0x160]
000000000077a128	stp	x22, x21, [sp, #0x170]
000000000077a12c	stp	x20, x19, [sp, #0x180]
000000000077a130	stp	x29, x30, [sp, #0x190]
000000000077a134	add	x29, sp, #0x190
000000000077a138	mov	x20, x4
000000000077a13c	mov	x27, x3
000000000077a140	mov	x19, x2
000000000077a144	str	x0, [sp, #0x40]
000000000077a148	str	x1, [sp, #0x68]
000000000077a14c	mov	x0, x1
000000000077a150	bl	__ZNK5Avoid7ConnRef11routingTypeEv
000000000077a154	cmp	x20, #0x0
000000000077a158	csel	x8, x19, x20, eq
000000000077a15c	stp	x19, x8, [sp, #0x18]
000000000077a160	str	w0, [sp, #0x64]
000000000077a164	cmp	w0, #0x2
000000000077a168	b.ne	0x77a250
000000000077a16c	ldrh	w8, [x27, #0xe]
000000000077a170	adrp	x9, 499 ; 0x96d000
000000000077a174	add	x9, x9, #0x77e
000000000077a178	ldrh	w9, [x9]
000000000077a17c	tst	w9, w8
000000000077a180	b.eq	0x77a250
000000000077a184	adrp	x9, 499 ; 0x96d000
000000000077a188	add	x9, x9, #0x782
000000000077a18c	ldrh	w9, [x9]
000000000077a190	tst	w9, w8
000000000077a194	b.ne	0x77a250
000000000077a198	ldr	x8, [sp, #0x20]
000000000077a19c	add	x0, x8, #0x10
000000000077a1a0	add	x20, x27, #0x10
000000000077a1a4	mov	x1, x20
000000000077a1a8	bl	__ZN5Avoid13manhattanDistERKNS_5PointES2_
000000000077a1ac	add	x19, x27, #0x68
000000000077a1b0	ldr	x21, [x27, #0x70]
000000000077a1b4	cmp	x21, x19
000000000077a1b8	b.eq	0x77a250
000000000077a1bc	adrp	x8, 499 ; 0x96d000
000000000077a1c0	add	x8, x8, #0x780
000000000077a1c4	ldrh	w22, [x8]
000000000077a1c8	ldr	x0, [x21, #0x10]
000000000077a1cc	mov	x1, x27
000000000077a1d0	bl	__ZNK5Avoid7EdgeInf9otherVertEPKNS_7VertInfE
000000000077a1d4	mov	x24, x0
000000000077a1d8	ldrh	w8, [x0, #0xe]
000000000077a1dc	tst	w22, w8
000000000077a1e0	b.eq	0x77a234
000000000077a1e4	add	x23, x24, #0x68
000000000077a1e8	ldr	x26, [x24, #0x70]
000000000077a1ec	cmp	x26, x23
000000000077a1f0	b.eq	0x77a244
000000000077a1f4	ldr	x0, [x26, #0x10]
000000000077a1f8	mov	x1, x24
000000000077a1fc	bl	__ZNK5Avoid7EdgeInf9otherVertEPKNS_7VertInfE
000000000077a200	cmp	x0, x27
000000000077a204	b.eq	0x77a22c
000000000077a208	mov	x25, x0
000000000077a20c	add	x0, x0, #0x10
000000000077a210	mov	x1, x20
000000000077a214	bl	__ZNK5Avoid5PointeqERKS0_
000000000077a218	tbnz	w0, #0x0, 0x77a22c
000000000077a21c	ldr	x0, [sp, #0x40]
000000000077a220	mov	x2, x24
000000000077a224	mov	x3, x25
000000000077a228	bl	__ZN5Avoid16AStarPathPrivate25determineEndPointLocationEdPNS_7VertInfES2_S2_i
000000000077a22c	ldr	x26, [x26, #0x8]
000000000077a230	b	0x77a1ec
000000000077a234	ldr	x0, [sp, #0x40]
000000000077a238	mov	x2, x27
000000000077a23c	mov	x3, x24
000000000077a240	bl	__ZN5Avoid16AStarPathPrivate25determineEndPointLocationEdPNS_7VertInfES2_S2_i
000000000077a244	ldr	x21, [x21, #0x8]
000000000077a248	cmp	x21, x19
000000000077a24c	b.ne	0x77a1c8
000000000077a250	ldr	x22, [sp, #0x40]
000000000077a254	ldp	x8, x9, [x22, #0x30]
000000000077a258	cmp	x8, x9
000000000077a25c	b.ne	0x77a424
000000000077a260	mov	x0, x22
000000000077a264	ldr	x9, [x0, #0x40]!
000000000077a268	cmp	x8, x9
000000000077a26c	b.eq	0x77a27c
000000000077a270	str	x27, [x8], #0x8
000000000077a274	str	x8, [x22, #0x38]
000000000077a278	b	0x77a2c4
000000000077a27c	mov	w1, #0x1
000000000077a280	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid7VertInfEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000077a284	add	x9, x0, x1, lsl #3
000000000077a288	mov	x10, x0
000000000077a28c	str	x27, [x10], #0x8
000000000077a290	ldp	x11, x8, [x22, #0x30]
000000000077a294	cmp	x8, x11
000000000077a298	b.eq	0x77a2b0
000000000077a29c	ldr	x12, [x8, #-0x8]!
000000000077a2a0	str	x12, [x0, #-0x8]!
000000000077a2a4	cmp	x8, x11
000000000077a2a8	b.ne	0x77a29c
000000000077a2ac	ldr	x8, [x22, #0x30]
000000000077a2b0	stp	x0, x10, [x22, #0x30]
000000000077a2b4	str	x9, [x22, #0x40]
000000000077a2b8	cbz	x8, 0x77a2c4
000000000077a2bc	mov	x0, x8
000000000077a2c0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000077a2c4	mov	x8, x22
000000000077a2c8	ldr	x11, [x8, #0x58]!
000000000077a2cc	ldur	x10, [x8, #-0x8]
000000000077a2d0	cmp	x10, x11
000000000077a2d4	b.hs	0x77a2e8
000000000077a2d8	mov	w8, #0xf
000000000077a2dc	str	w8, [x10], #0x4
000000000077a2e0	str	x10, [x22, #0x50]
000000000077a2e4	b	0x77a378
000000000077a2e8	sub	x9, x8, #0x10
000000000077a2ec	ldr	x0, [x9]
000000000077a2f0	sub	x12, x10, x0
000000000077a2f4	asr	x19, x12, #2
000000000077a2f8	add	x12, x19, #0x1
000000000077a2fc	lsr	x13, x12, #62
000000000077a300	cbnz	x13, 0x77b340
000000000077a304	mov	x9, #0x7ffffffffffffffc
000000000077a308	sub	x11, x11, x0
000000000077a30c	asr	x13, x11, #1
000000000077a310	cmp	x13, x12
000000000077a314	csel	x12, x13, x12, hi
000000000077a318	cmp	x11, x9
000000000077a31c	mov	x9, #0x3fffffffffffffff
000000000077a320	csel	x1, x12, x9, lo
000000000077a324	cbz	x1, 0x77a33c
000000000077a328	mov	x0, x8
000000000077a32c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000077a330	mov	x8, x0
000000000077a334	ldp	x0, x10, [x22, #0x48]
000000000077a338	b	0x77a340
000000000077a33c	mov	x8, #0x0
000000000077a340	add	x9, x8, x19, lsl #2
000000000077a344	add	x8, x8, x1, lsl #2
000000000077a348	mov	w12, #0xf
000000000077a34c	mov	x11, x9
000000000077a350	str	w12, [x11], #0x4
000000000077a354	cmp	x10, x0
000000000077a358	b.eq	0x77a368
000000000077a35c	ldr	w12, [x10, #-0x4]!
000000000077a360	str	w12, [x9, #-0x4]!
000000000077a364	b	0x77a354
000000000077a368	stp	x9, x11, [x22, #0x48]
000000000077a36c	str	x8, [x22, #0x58]
000000000077a370	cbz	x0, 0x77a378
000000000077a374	bl	0x889280 ; symbol stub for: __ZdlPv
000000000077a378	mov	x8, x22
000000000077a37c	ldr	x11, [x8, #0x70]!
000000000077a380	ldur	x10, [x8, #-0x8]
000000000077a384	cmp	x10, x11
000000000077a388	b.hs	0x77a398
000000000077a38c	str	xzr, [x10], #0x8
000000000077a390	str	x10, [x22, #0x68]
000000000077a394	b	0x77a424
000000000077a398	sub	x9, x8, #0x10
000000000077a39c	ldr	x0, [x9]
000000000077a3a0	sub	x12, x10, x0
000000000077a3a4	asr	x19, x12, #3
000000000077a3a8	add	x12, x19, #0x1
000000000077a3ac	lsr	x13, x12, #61
000000000077a3b0	cbnz	x13, 0x77b348
000000000077a3b4	mov	x9, #0x7ffffffffffffff8
000000000077a3b8	sub	x11, x11, x0
000000000077a3bc	asr	x13, x11, #2
000000000077a3c0	cmp	x13, x12
000000000077a3c4	csel	x12, x13, x12, hi
000000000077a3c8	cmp	x11, x9
000000000077a3cc	mov	x9, #0x1fffffffffffffff
000000000077a3d0	csel	x1, x12, x9, lo
000000000077a3d4	cbz	x1, 0x77a3ec
000000000077a3d8	mov	x0, x8
000000000077a3dc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000077a3e0	mov	x8, x0
000000000077a3e4	ldp	x0, x10, [x22, #0x60]
000000000077a3e8	b	0x77a3f0
000000000077a3ec	mov	x8, #0x0
000000000077a3f0	add	x9, x8, x19, lsl #3
000000000077a3f4	add	x8, x8, x1, lsl #3
000000000077a3f8	mov	x11, x9
000000000077a3fc	str	xzr, [x11], #0x8
000000000077a400	cmp	x10, x0
000000000077a404	b.eq	0x77a414
000000000077a408	ldr	d0, [x10, #-0x8]!
000000000077a40c	str	d0, [x9, #-0x8]!
000000000077a410	b	0x77a400
000000000077a414	stp	x9, x11, [x22, #0x60]
000000000077a418	str	x8, [x22, #0x70]
000000000077a41c	cbz	x0, 0x77a424
000000000077a420	bl	0x889280 ; symbol stub for: __ZdlPv
000000000077a424	adrp	x8, -10 ; 0x770000
000000000077a428	add	x8, x8, #0x2e0
000000000077a42c	adrp	x9, -10 ; 0x770000
000000000077a430	add	x9, x9, #0x300
000000000077a434	stp	xzr, xzr, [x29, #-0xa0]
000000000077a438	stur	xzr, [x29, #-0x90]
000000000077a43c	ldr	w10, [sp, #0x64]
000000000077a440	cmp	w10, #0x2
000000000077a444	csel	x8, x9, x8, eq
000000000077a448	str	x8, [sp, #0x58]
000000000077a44c	b.ne	0x77a4a4
000000000077a450	add	x8, sp, #0xa0
000000000077a454	ldr	x0, [sp, #0x68]
000000000077a458	bl	__ZNK5Avoid7ConnRef20possibleDstPinPointsEv
000000000077a45c	ldur	x0, [x29, #-0xa0]
000000000077a460	cbz	x0, 0x77a46c
000000000077a464	stur	x0, [x29, #-0x98]
000000000077a468	bl	0x889280 ; symbol stub for: __ZdlPv
000000000077a46c	ldp	x8, x10, [sp, #0xa0]
000000000077a470	stp	x8, x10, [x29, #-0xa0]
000000000077a474	ldr	x9, [sp, #0xb0]
000000000077a478	stur	x9, [x29, #-0x90]
000000000077a47c	add	x20, x27, #0x10
000000000077a480	cmp	x10, x9
000000000077a484	b.eq	0x77a4b0
000000000077a488	ldr	q0, [x20]
000000000077a48c	ldr	x8, [x20, #0x10]
000000000077a490	str	x8, [x10, #0x10]
000000000077a494	str	q0, [x10]
000000000077a498	add	x8, x10, #0x18
000000000077a49c	stur	x8, [x29, #-0x98]
000000000077a4a0	b	0x77a570
000000000077a4a4	mov	x9, #0x0
000000000077a4a8	mov	x8, #0x0
000000000077a4ac	add	x20, x27, #0x10
000000000077a4b0	sub	x10, x29, #0xa0
000000000077a4b4	add	x0, x10, #0x10
000000000077a4b8	mov	x10, #-0x5555555555555556
000000000077a4bc	movk	x10, #0xaaa, lsl #48
000000000077a4c0	sub	x8, x9, x8
000000000077a4c4	asr	x8, x8, #3
000000000077a4c8	mov	x9, #-0x5555555555555556
000000000077a4cc	movk	x9, #0xaaab
000000000077a4d0	mul	x21, x8, x9
000000000077a4d4	add	x8, x21, #0x1
000000000077a4d8	cmp	x8, x10
000000000077a4dc	b.hi	0x77b334
000000000077a4e0	lsl	x9, x21, #1
000000000077a4e4	cmp	x9, x8
000000000077a4e8	csel	x8, x9, x8, hi
000000000077a4ec	mov	x9, #0x5555555555555555
000000000077a4f0	movk	x9, #0x555, lsl #48
; ... (truncated 966 instructions)
```

### `Avoid::ConnectorCrossings::countForSegment(unsigned long, bool)`

- **符号原名**：`__ZN5Avoid18ConnectorCrossings15countForSegmentEmb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1038 行

```asm
000000000079f2c8	stp	d11, d10, [sp, #-0x80]!
000000000079f2cc	stp	d9, d8, [sp, #0x10]
000000000079f2d0	stp	x28, x27, [sp, #0x20]
000000000079f2d4	stp	x26, x25, [sp, #0x30]
000000000079f2d8	stp	x24, x23, [sp, #0x40]
000000000079f2dc	stp	x22, x21, [sp, #0x50]
000000000079f2e0	stp	x20, x19, [sp, #0x60]
000000000079f2e4	stp	x29, x30, [sp, #0x70]
000000000079f2e8	add	x29, sp, #0x70
000000000079f2ec	sub	sp, sp, #0x1e0
000000000079f2f0	str	w2, [sp, #0x68]
000000000079f2f4	mov	x20, x1
000000000079f2f8	mov	x21, x0
000000000079f2fc	mov	x8, #0x7fefffffffffffff
000000000079f300	dup.2d	v0, x8
000000000079f304	mov	x8, x0
000000000079f308	str	q0, [x8, #0x50]!
000000000079f30c	stur	xzr, [x8, #-0x20]
000000000079f310	str	x8, [sp, #0x30]
000000000079f314	ldur	x8, [x8, #-0x30]
000000000079f318	cbz	x8, 0x79f32c
000000000079f31c	ldr	w9, [x8, #0xc]
000000000079f320	cmp	w9, #0x2
000000000079f324	cset	w11, ne
000000000079f328	b	0x79f330
000000000079f32c	mov	w11, #0x1
000000000079f330	ldr	x9, [x21, #0x28]
000000000079f334	cbz	x9, 0x7a02a4
000000000079f338	ldr	w10, [x9, #0xc]
000000000079f33c	cmp	w10, #0x2
000000000079f340	cset	w12, ne
000000000079f344	cbz	x8, 0x79f350
000000000079f348	ldrb	w8, [x8, #0x18]
000000000079f34c	ubfx	w8, w8, #6, #1
000000000079f350	cbz	x9, 0x79f35c
000000000079f354	ldrb	w9, [x9, #0x18]
000000000079f358	ubfx	w9, w9, #6, #1
000000000079f35c	ldrb	w10, [x21, #0x18]
000000000079f360	cmp	w10, #0x0
000000000079f364	cset	w10, ne
000000000079f368	orr	w8, w10, w8
000000000079f36c	orr	w8, w8, w9
000000000079f370	orr	w8, w8, w11
000000000079f374	orr	w8, w8, w12
000000000079f378	cmp	w8, #0x1
000000000079f37c	stp	w12, w11, [sp, #0x20]
000000000079f380	b.ne	0x79f3dc
000000000079f384	ldr	x0, [x21, #0x10]
000000000079f388	ldr	x8, [x0]
000000000079f38c	ldr	x8, [x8, #0x20]
000000000079f390	blr	x8
000000000079f394	mov	x19, x0
000000000079f398	ldrb	w1, [x21, #0x8]
000000000079f39c	cmp	w1, #0x0
000000000079f3a0	mov	x8, #0x3cb0000000000000
000000000079f3a4	fmov	d0, x8
000000000079f3a8	movi	d1, #0000000000000000
000000000079f3ac	fcsel	d0, d1, d0, ne
000000000079f3b0	ldr	x0, [x21]
000000000079f3b4	ldr	x2, [x21, #0x10]
000000000079f3b8	bl	__ZN5Avoid22splitBranchingSegmentsERNS_7PolygonEbS1_d
000000000079f3bc	ldr	x0, [x21, #0x10]
000000000079f3c0	ldr	x8, [x0]
000000000079f3c4	ldr	x8, [x8, #0x20]
000000000079f3c8	blr	x8
000000000079f3cc	sub	x8, x20, x19
000000000079f3d0	add	x8, x8, x0
000000000079f3d4	str	x8, [sp, #0x70]
000000000079f3d8	b	0x79f3e0
000000000079f3dc	str	x20, [sp, #0x70]
000000000079f3e0	ldr	x0, [x21]
000000000079f3e4	ldr	x8, [x0]
000000000079f3e8	ldr	x8, [x8, #0x20]
000000000079f3ec	blr	x8
000000000079f3f0	mov	x26, x0
000000000079f3f4	ldr	x0, [x21, #0x10]
000000000079f3f8	ldr	x20, [x0, #0x10]
000000000079f3fc	ldr	x8, [x0]
000000000079f400	ldr	x8, [x8, #0x20]
000000000079f404	blr	x8
000000000079f408	cmp	x0, x26
000000000079f40c	csel	x8, x0, x26, lo
000000000079f410	lsl	x9, x8, #3
000000000079f414	lsr	x8, x8, #61
000000000079f418	cmp	x8, #0x0
000000000079f41c	csinv	x19, x9, xzr, eq
000000000079f420	mov	x0, x19
000000000079f424	bl	0x88928c ; symbol stub for: __Znam
000000000079f428	str	x0, [sp, #0xd0]
000000000079f42c	mov	x0, x19
000000000079f430	bl	0x88928c ; symbol stub for: __Znam
000000000079f434	mov	x23, x0
000000000079f438	ldrb	w22, [x21, #0x8]
000000000079f43c	cmp	x26, x22
000000000079f440	b.ls	0x7a026c
000000000079f444	ldr	x10, [sp, #0x70]
000000000079f448	sub	x8, x10, #0x1
000000000079f44c	mov	w9, #0x18
000000000079f450	madd	x9, x10, x9, x20
000000000079f454	str	x9, [sp, #0x80]
000000000079f458	sub	x9, x9, #0x18
000000000079f45c	str	x9, [sp, #0x78]
000000000079f460	sub	x9, x26, #0x1
000000000079f464	str	x9, [sp, #0xa0]
000000000079f468	ldp	w11, w9, [sp, #0x20]
000000000079f46c	orr	w9, w9, w11
000000000079f470	str	w9, [sp, #0x6c]
000000000079f474	sub	x9, x29, #0xf8
000000000079f478	add	x11, x9, #0x8
000000000079f47c	str	x11, [sp, #0x18]
000000000079f480	sub	x11, x10, #0x2
000000000079f484	mov	w24, #0x18
000000000079f488	madd	x8, x8, x24, x20
000000000079f48c	add	x8, x8, #0x8
000000000079f490	stp	x8, x11, [sp, #0x8]
000000000079f494	madd	x8, x10, x24, x20
000000000079f498	add	x8, x8, #0x8
000000000079f49c	str	x8, [sp]
000000000079f4a0	lsl	x11, x26, #1
000000000079f4a4	add	x8, x9, #0x40
000000000079f4a8	stp	x8, x26, [sp, #0x40]
000000000079f4ac	add	x8, sp, #0xd8
000000000079f4b0	add	x8, x8, #0x40
000000000079f4b4	str	x8, [sp, #0x28]
000000000079f4b8	and	x8, x10, #0xffffffff
000000000079f4bc	sxtw	x9, w26
000000000079f4c0	stp	x9, x11, [sp, #0x50]
000000000079f4c4	add	w9, w10, #0x1
000000000079f4c8	str	x9, [sp, #0x98]
000000000079f4cc	lsl	x8, x8, #1
000000000079f4d0	add	x8, x8, w10, uxtw
000000000079f4d4	lsl	x8, x8, #3
000000000079f4d8	str	x8, [sp, #0x38]
000000000079f4dc	movi	d10, #0000000000000000
000000000079f4e0	stp	x23, x21, [sp, #0xc0]
000000000079f4e4	ldr	x8, [x21]
000000000079f4e8	ldr	x9, [sp, #0xa0]
000000000079f4ec	add	x9, x9, x22
000000000079f4f0	udiv	x10, x9, x26
000000000079f4f4	msub	x9, x10, x26, x9
000000000079f4f8	ldr	x8, [x8, #0x10]
000000000079f4fc	madd	x19, x9, x24, x8
000000000079f500	madd	x28, x22, x24, x8
000000000079f504	ldr	x24, [sp, #0x78]
000000000079f508	mov	x0, x24
000000000079f50c	mov	x1, x19
000000000079f510	bl	__ZNK5Avoid5PointeqERKS0_
000000000079f514	mov	x20, x0
000000000079f518	ldr	x21, [sp, #0x80]
000000000079f51c	mov	x0, x21
000000000079f520	mov	x1, x19
000000000079f524	bl	__ZNK5Avoid5PointeqERKS0_
000000000079f528	mov	x25, x0
000000000079f52c	mov	x0, x21
000000000079f530	mov	x1, x28
000000000079f534	bl	__ZNK5Avoid5PointeqERKS0_
000000000079f538	mov	x27, x0
000000000079f53c	mov	x0, x24
000000000079f540	mov	x1, x28
000000000079f544	bl	__ZNK5Avoid5PointeqERKS0_
000000000079f548	and	w8, w20, w27
000000000079f54c	tbnz	w8, #0x0, 0x79f624
000000000079f550	and	w8, w25, w0
000000000079f554	cbnz	w8, 0x79f624
000000000079f558	orr	w8, w25, w27
000000000079f55c	orr	w8, w8, w0
000000000079f560	mov	w24, #0x18
000000000079f564	tbnz	w8, #0x0, 0x7a0078
000000000079f568	cbz	w20, 0x79f648
000000000079f56c	ldr	x8, [sp, #0xc8]
000000000079f570	ldrb	w8, [x8, #0x8]
000000000079f574	cbz	w8, 0x79f580
000000000079f578	cmp	x22, #0x1
000000000079f57c	b.eq	0x7a0078
000000000079f580	ldr	x8, [sp, #0xc8]
000000000079f584	ldr	x8, [x8]
000000000079f588	sub	x21, x22, #0x2
000000000079f58c	add	x9, x21, x26
000000000079f590	udiv	x10, x9, x26
000000000079f594	msub	x20, x10, x26, x9
000000000079f598	ldr	x8, [x8, #0x10]
000000000079f59c	madd	x1, x20, x24, x8
000000000079f5a0	ldr	x0, [sp, #0x80]
000000000079f5a4	bl	__ZNK5Avoid5PointeqERKS0_
000000000079f5a8	cmp	w0, #0x0
000000000079f5ac	ldr	x8, [sp, #0x70]
000000000079f5b0	ccmp	x8, #0x1, #0x0, eq
000000000079f5b4	b.ls	0x7a0078
000000000079f5b8	ldr	x27, [sp, #0xc8]
000000000079f5bc	ldr	x8, [x27]
000000000079f5c0	ldr	x8, [x8, #0x10]
000000000079f5c4	madd	x20, x20, x24, x8
000000000079f5c8	ldr	x8, [x27, #0x10]
000000000079f5cc	ldr	x8, [x8, #0x10]
000000000079f5d0	ldr	x9, [sp, #0x10]
000000000079f5d4	madd	x25, x9, x24, x8
000000000079f5d8	mov	x0, x25
000000000079f5dc	mov	x1, x28
000000000079f5e0	bl	__ZNK5Avoid5PointeqERKS0_
000000000079f5e4	tbnz	w0, #0x0, 0x79f5f8
000000000079f5e8	mov	x0, x25
000000000079f5ec	mov	x1, x20
000000000079f5f0	bl	__ZNK5Avoid5PointeqERKS0_
000000000079f5f4	cbz	w0, 0x7a00d0
000000000079f5f8	mov	x0, x25
000000000079f5fc	mov	x1, x20
000000000079f600	bl	__ZNK5Avoid5PointeqERKS0_
000000000079f604	mov	x20, x0
000000000079f608	cmp	w0, #0x0
000000000079f60c	mov	x8, x22
000000000079f610	mov	x9, #-0x1
000000000079f614	cneg	x22, x9, eq
000000000079f618	str	x8, [sp, #0x60]
000000000079f61c	csel	x8, x8, x21, ne
000000000079f620	b	0x79f6b8
000000000079f624	mov	w24, #0x18
000000000079f628	ldr	w8, [sp, #0x68]
000000000079f62c	tbz	w8, #0x0, 0x7a0078
000000000079f630	str	x22, [sp, #0x60]
000000000079f634	tbz	w27, #0x0, 0x79f6a8
000000000079f638	mov	w20, #0x1
000000000079f63c	mov	x8, x22
000000000079f640	mov	x22, #-0x1
000000000079f644	b	0x79f6b4
000000000079f648	ldr	w8, [sp, #0x6c]
000000000079f64c	cbz	w8, 0x7a0078
000000000079f650	sub	x0, x29, #0xf8
000000000079f654	bl	__ZN5Avoid5PointC1Ev
000000000079f658	sub	x4, x29, #0xf8
000000000079f65c	ldp	x0, x1, [sp, #0x78]
000000000079f660	mov	x2, x19
000000000079f664	mov	x3, x28
000000000079f668	ldr	x5, [sp, #0x18]
000000000079f66c	bl	__ZN5Avoid21segmentIntersectPointERKNS_5PointES2_S2_S2_PdS3_
000000000079f670	cmp	w0, #0x1
000000000079f674	b.ne	0x7a0078
000000000079f678	ldr	x20, [sp, #0xc8]
000000000079f67c	ldrb	w8, [x20, #0x8]
000000000079f680	cbz	w8, 0x7a008c
000000000079f684	ldr	w8, [x20, #0x30]
000000000079f688	add	w8, w8, #0x1
000000000079f68c	str	w8, [x20, #0x30]
000000000079f690	ldr	x0, [x20, #0x38]
000000000079f694	cbz	x0, 0x7a0078
000000000079f698	sub	x1, x29, #0xf8
000000000079f69c	sub	x2, x29, #0xf8
000000000079f6a0	bl	__ZNSt3__16__treeIN5Avoid5PointENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000079f6a4	b	0x7a0078
000000000079f6a8	mov	w20, #0x0
000000000079f6ac	sub	x8, x22, #0x1
; ... (truncated 788 instructions)
```

### `Avoid::Polygon::curvedPolyline(double, bool) const`

- **符号原名**：`__ZNK5Avoid7Polygon14curvedPolylineEdb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：993 行

```asm
000000000077e270	sub	sp, sp, #0x180
000000000077e274	stp	d11, d10, [sp, #0x100]
000000000077e278	stp	d9, d8, [sp, #0x110]
000000000077e27c	stp	x28, x27, [sp, #0x120]
000000000077e280	stp	x26, x25, [sp, #0x130]
000000000077e284	stp	x24, x23, [sp, #0x140]
000000000077e288	stp	x22, x21, [sp, #0x150]
000000000077e28c	stp	x20, x19, [sp, #0x160]
000000000077e290	stp	x29, x30, [sp, #0x170]
000000000077e294	add	x29, sp, #0x170
000000000077e298	mov	x22, x1
000000000077e29c	fmov	d8, d0
000000000077e2a0	mov	x27, x0
000000000077e2a4	mov	x19, x8
000000000077e2a8	add	x8, sp, #0xa0
000000000077e2ac	bl	__ZNK5Avoid7Polygon8simplifyEv
000000000077e2b0	adrp	x8, 602 ; 0x9d8000
000000000077e2b4	add	x8, x8, #0x590
000000000077e2b8	str	x8, [x19]
000000000077e2bc	str	wzr, [x19, #0x8]
000000000077e2c0	movi.2d	v0, #0000000000000000
000000000077e2c4	mov	x20, x19
000000000077e2c8	str	q0, [x20, #0x10]!
000000000077e2cc	stp	q0, q0, [x19, #0x20]
000000000077e2d0	str	q0, [x19, #0x40]
000000000077e2d4	str	xzr, [x19, #0x50]
000000000077e2d8	ldr	x8, [x27]
000000000077e2dc	ldr	x8, [x8, #0x20]
000000000077e2e0	mov	x0, x27
000000000077e2e4	blr	x8
000000000077e2e8	ldr	w8, [x27, #0x8]
000000000077e2ec	str	w8, [x19, #0x8]
000000000077e2f0	cmp	x0, #0x2
000000000077e2f4	b.hi	0x77e368
000000000077e2f8	cmp	x19, x27
000000000077e2fc	b.eq	0x77e344
000000000077e300	ldp	x1, x2, [x27, #0x10]
000000000077e304	sub	x8, x2, x1
000000000077e308	asr	x8, x8, #3
000000000077e30c	mov	x9, #-0x5555555555555556
000000000077e310	movk	x9, #0xaaab
000000000077e314	mul	x3, x8, x9
000000000077e318	mov	x0, x20
000000000077e31c	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
000000000077e320	add	x0, x19, #0x28
000000000077e324	ldp	x1, x2, [x27, #0x28]
000000000077e328	sub	x3, x2, x1
000000000077e32c	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE18__assign_with_sizeB8ue170006IPcS5_EEvT_T0_l
000000000077e330	add	x0, x19, #0x40
000000000077e334	ldp	x1, x2, [x27, #0x40]
000000000077e338	sub	x8, x2, x1
000000000077e33c	asr	x3, x8, #5
000000000077e340	bl	__ZNSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE18__assign_with_sizeB8ue170006IPS4_S9_EEvT_T0_l
000000000077e344	add	x20, x19, #0x28
000000000077e348	ldp	x22, x8, [x19, #0x30]
000000000077e34c	cmp	x22, x8
000000000077e350	b.hs	0x77e408
000000000077e354	mov	w8, #0x4d
000000000077e358	strb	w8, [x22], #0x1
000000000077e35c	str	x22, [x19, #0x30]
000000000077e360	mov	x21, x22
000000000077e364	b	0x77e55c
000000000077e368	str	x27, [sp]
000000000077e36c	cbz	w22, 0x77e3d4
000000000077e370	ldr	x8, [sp, #0xb0]
000000000077e374	ldp	d0, d1, [x8]
000000000077e378	stp	d1, d0, [sp, #0x90]
000000000077e37c	ldp	d0, d1, [x8, #0x18]
000000000077e380	stp	d1, d0, [sp, #0x80]
000000000077e384	add	x0, sp, #0x98
000000000077e388	add	x1, sp, #0x90
000000000077e38c	add	x2, sp, #0x88
000000000077e390	add	x3, sp, #0x80
000000000077e394	mov	w4, #0x1
000000000077e398	fmov	d0, d8
000000000077e39c	bl	__ZN5AvoidL12shorten_lineERdS0_S0_S0_jd
000000000077e3a0	ldp	d9, d10, [sp, #0x90]
000000000077e3a4	mov	x0, x19
000000000077e3a8	ldr	x9, [x0, #0x20]!
000000000077e3ac	ldur	x10, [x0, #-0x8]
000000000077e3b0	cmp	x10, x9
000000000077e3b4	b.hs	0x77e448
000000000077e3b8	stp	d10, d9, [x10]
000000000077e3bc	str	wzr, [x10, #0x10]
000000000077e3c0	mov	w8, #0x8
000000000077e3c4	strh	w8, [x10, #0x14]
000000000077e3c8	add	x8, x10, #0x18
000000000077e3cc	str	x8, [x19, #0x18]
000000000077e3d0	b	0x77e680
000000000077e3d4	ldr	x23, [x27, #0x10]
000000000077e3d8	mov	x0, x19
000000000077e3dc	ldr	x8, [x0, #0x20]!
000000000077e3e0	ldur	x9, [x0, #-0x8]
000000000077e3e4	cmp	x9, x8
000000000077e3e8	b.eq	0x77e4a8
000000000077e3ec	ldr	q0, [x23]
000000000077e3f0	ldr	x8, [x23, #0x10]
000000000077e3f4	str	x8, [x9, #0x10]
000000000077e3f8	str	q0, [x9]
000000000077e3fc	add	x8, x9, #0x18
000000000077e400	str	x8, [x19, #0x18]
000000000077e404	b	0x77e778
000000000077e408	ldr	x23, [x20]
000000000077e40c	sub	x24, x22, x23
000000000077e410	adds	x9, x24, #0x1
000000000077e414	b.mi	0x77f128
000000000077e418	mov	x10, #0x3fffffffffffffff
000000000077e41c	sub	x8, x8, x23
000000000077e420	lsl	x11, x8, #1
000000000077e424	cmp	x11, x9
000000000077e428	csel	x9, x11, x9, hi
000000000077e42c	cmp	x8, x10
000000000077e430	mov	x8, #0x7fffffffffffffff
000000000077e434	csel	x21, x9, x8, lo
000000000077e438	cbz	x21, 0x77e4fc
000000000077e43c	mov	x0, x21
000000000077e440	bl	0x889298 ; symbol stub for: __Znwm
000000000077e444	b	0x77e500
000000000077e448	mov	x8, #-0x5555555555555556
000000000077e44c	movk	x8, #0xaaa, lsl #48
000000000077e450	ldr	x11, [x20]
000000000077e454	sub	x10, x10, x11
000000000077e458	asr	x10, x10, #3
000000000077e45c	mov	x12, #-0x5555555555555556
000000000077e460	movk	x12, #0xaaab
000000000077e464	mul	x21, x10, x12
000000000077e468	add	x10, x21, #0x1
000000000077e46c	cmp	x10, x8
000000000077e470	b.hi	0x77f140
000000000077e474	sub	x9, x9, x11
000000000077e478	asr	x9, x9, #3
000000000077e47c	mul	x9, x9, x12
000000000077e480	lsl	x11, x9, #1
000000000077e484	cmp	x11, x10
000000000077e488	csel	x10, x11, x10, hi
000000000077e48c	mov	x11, #0x5555555555555555
000000000077e490	movk	x11, #0x555, lsl #48
000000000077e494	cmp	x9, x11
000000000077e498	csel	x1, x10, x8, lo
000000000077e49c	cbz	x1, 0x77e618
000000000077e4a0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN5Avoid5PointEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000077e4a4	b	0x77e61c
000000000077e4a8	mov	x8, #-0x5555555555555556
000000000077e4ac	movk	x8, #0xaaa, lsl #48
000000000077e4b0	ldr	x10, [x20]
000000000077e4b4	sub	x9, x9, x10
000000000077e4b8	asr	x9, x9, #3
000000000077e4bc	mov	x10, #-0x5555555555555556
000000000077e4c0	movk	x10, #0xaaab
000000000077e4c4	mul	x21, x9, x10
000000000077e4c8	add	x9, x21, #0x1
000000000077e4cc	cmp	x9, x8
000000000077e4d0	b.hi	0x77f164
000000000077e4d4	lsl	x10, x21, #1
000000000077e4d8	cmp	x10, x9
000000000077e4dc	csel	x9, x10, x9, hi
000000000077e4e0	mov	x10, #0x5555555555555555
000000000077e4e4	movk	x10, #0x555, lsl #48
000000000077e4e8	cmp	x21, x10
000000000077e4ec	csel	x1, x9, x8, lo
000000000077e4f0	cbz	x1, 0x77e710
000000000077e4f4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN5Avoid5PointEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000077e4f8	b	0x77e714
000000000077e4fc	mov	x0, #0x0
000000000077e500	add	x9, x0, x24
000000000077e504	add	x8, x0, x21
000000000077e508	mov	w10, #0x4d
000000000077e50c	mov	x21, x9
000000000077e510	strb	w10, [x21], #0x1
000000000077e514	cmp	x22, x23
000000000077e518	b.eq	0x77e540
000000000077e51c	mvn	x9, x23
000000000077e520	add	x9, x9, x22
000000000077e524	ldrb	w10, [x22, #-0x1]!
000000000077e528	strb	w10, [x0, x9]
000000000077e52c	sub	x9, x9, #0x1
000000000077e530	cmp	x22, x23
000000000077e534	b.ne	0x77e524
000000000077e538	ldr	x22, [x20]
000000000077e53c	b	0x77e544
000000000077e540	mov	x0, x9
000000000077e544	stp	x0, x21, [x19, #0x28]
000000000077e548	str	x8, [x19, #0x38]
000000000077e54c	cbz	x22, 0x77e55c
000000000077e550	mov	x0, x22
000000000077e554	bl	0x889280 ; symbol stub for: __ZdlPv
000000000077e558	ldr	x21, [x19, #0x30]
000000000077e55c	ldr	x8, [x19, #0x38]
000000000077e560	cmp	x21, x8
000000000077e564	b.hs	0x77e578
000000000077e568	mov	w8, #0x4c
000000000077e56c	strb	w8, [x21], #0x1
000000000077e570	str	x21, [x19, #0x30]
000000000077e574	b	0x77f088
000000000077e578	ldr	x23, [x20]
000000000077e57c	sub	x24, x21, x23
000000000077e580	adds	x9, x24, #0x1
000000000077e584	b.mi	0x77f134
000000000077e588	mov	x10, #0x3fffffffffffffff
000000000077e58c	sub	x8, x8, x23
000000000077e590	lsl	x11, x8, #1
000000000077e594	cmp	x11, x9
000000000077e598	csel	x9, x11, x9, hi
000000000077e59c	cmp	x8, x10
000000000077e5a0	mov	x8, #0x7fffffffffffffff
000000000077e5a4	csel	x22, x9, x8, lo
000000000077e5a8	cbz	x22, 0x77e5b8
000000000077e5ac	mov	x0, x22
000000000077e5b0	bl	0x889298 ; symbol stub for: __Znwm
000000000077e5b4	b	0x77e5bc
000000000077e5b8	mov	x0, #0x0
000000000077e5bc	add	x10, x0, x24
000000000077e5c0	add	x8, x0, x22
000000000077e5c4	mov	w11, #0x4c
000000000077e5c8	mov	x9, x10
000000000077e5cc	strb	w11, [x9], #0x1
000000000077e5d0	cmp	x21, x23
000000000077e5d4	b.eq	0x77e5fc
000000000077e5d8	mvn	x10, x23
000000000077e5dc	add	x10, x10, x21
000000000077e5e0	ldrb	w11, [x21, #-0x1]!
000000000077e5e4	strb	w11, [x0, x10]
000000000077e5e8	sub	x10, x10, #0x1
000000000077e5ec	cmp	x21, x23
000000000077e5f0	b.ne	0x77e5e0
000000000077e5f4	ldr	x21, [x20]
000000000077e5f8	b	0x77e600
000000000077e5fc	mov	x0, x10
000000000077e600	stp	x0, x9, [x19, #0x28]
000000000077e604	str	x8, [x19, #0x38]
000000000077e608	cbz	x21, 0x77f088
000000000077e60c	mov	x0, x21
000000000077e610	bl	0x889280 ; symbol stub for: __ZdlPv
000000000077e614	b	0x77f088
000000000077e618	mov	x0, #0x0
000000000077e61c	mov	w8, #0x18
000000000077e620	madd	x10, x21, x8, x0
000000000077e624	madd	x8, x1, x8, x0
000000000077e628	stp	d10, d9, [x10]
000000000077e62c	str	wzr, [x10, #0x10]
000000000077e630	mov	w9, #0x8
000000000077e634	strh	w9, [x10, #0x14]
000000000077e638	add	x9, x10, #0x18
000000000077e63c	ldp	x11, x0, [x19, #0x10]
000000000077e640	cmp	x0, x11
000000000077e644	b.eq	0x77e670
000000000077e648	ldur	q0, [x0, #-0x18]
000000000077e64c	ldur	x12, [x0, #-0xa]
000000000077e650	sub	x13, x0, #0x18
000000000077e654	stur	x12, [x10, #-0xa]
; ... (truncated 743 instructions)
```

### `Avoid::vertexSweep(Avoid::VertInf*)`

- **符号原名**：`__ZN5AvoidL11vertexSweepEPNS_7VertInfE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：713 行

```asm
000000000077fc04	sub	sp, sp, #0x1a0
000000000077fc08	stp	d13, d12, [sp, #0x110]
000000000077fc0c	stp	d11, d10, [sp, #0x120]
000000000077fc10	stp	d9, d8, [sp, #0x130]
000000000077fc14	stp	x28, x27, [sp, #0x140]
000000000077fc18	stp	x26, x25, [sp, #0x150]
000000000077fc1c	stp	x24, x23, [sp, #0x160]
000000000077fc20	stp	x22, x21, [sp, #0x170]
000000000077fc24	stp	x20, x19, [sp, #0x180]
000000000077fc28	stp	x29, x30, [sp, #0x190]
000000000077fc2c	add	x29, sp, #0x190
000000000077fc30	mov	x19, x0
000000000077fc34	ldr	x23, [x0]
000000000077fc38	add	x1, x0, #0x8
000000000077fc3c	sub	x20, x29, #0x98
000000000077fc40	sub	x0, x29, #0x98
000000000077fc44	bl	__ZN5Avoid6VertIDC1ERKS0_
000000000077fc48	ldr	q0, [x19, #0x10]
000000000077fc4c	stur	q0, [x29, #-0xb0]
000000000077fc50	ldr	x8, [x19, #0x20]
000000000077fc54	stur	x8, [x29, #-0xa0]
000000000077fc58	add	x8, sp, #0xc8
000000000077fc5c	add	x8, x8, #0x8
000000000077fc60	stp	xzr, xzr, [sp, #0xd0]
000000000077fc64	stp	x8, x20, [sp, #0x28]
000000000077fc68	str	x8, [sp, #0xc8]
000000000077fc6c	add	x0, x23, #0xb0
000000000077fc70	adrp	x2, 549 ; 0x9a4000
000000000077fc74	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000077fc78	sub	x1, x29, #0x98
000000000077fc7c	add	x3, sp, #0x30
000000000077fc80	add	x4, sp, #0xb0
000000000077fc84	bl	__ZNSt3__16__treeINS_12__value_typeIN5Avoid6VertIDENS_3setIjNS_4lessIjEENS_9allocatorIjEEEEEENS_19__map_value_compareIS3_SA_NS5_IS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
000000000077fc88	mov	x22, x0
000000000077fc8c	add	x21, x23, #0xc8
000000000077fc90	mov	x0, x21
000000000077fc94	bl	__ZN5Avoid11VertInfList10connsBeginEv
000000000077fc98	mov	x20, x0
000000000077fc9c	str	x23, [sp, #0x20]
000000000077fca0	mov	x0, x21
000000000077fca4	bl	__ZN5Avoid11VertInfList3endEv
000000000077fca8	mov	x21, x0
000000000077fcac	adrp	x8, 494 ; 0x96d000
000000000077fcb0	add	x8, x8, #0x77e
000000000077fcb4	cmp	x20, x0
000000000077fcb8	b.eq	0x77fe44
000000000077fcbc	ldrh	w25, [x8]
000000000077fcc0	add	x26, x22, #0x30
000000000077fcc4	adrp	x8, 494 ; 0x96d000
000000000077fcc8	add	x8, x8, #0x780
000000000077fccc	ldrh	w28, [x8]
000000000077fcd0	adrp	x22, 627 ; 0x9f2000
000000000077fcd4	add	x22, x22, #0xa78
000000000077fcd8	cmp	x20, x19
000000000077fcdc	b.eq	0x77fdd4
000000000077fce0	add	x23, x20, #0x8
000000000077fce4	mov	x0, x23
000000000077fce8	mov	x1, x22
000000000077fcec	bl	__ZNK5Avoid6VertIDeqERKS0_
000000000077fcf0	tbnz	w0, #0x0, 0x77fdd4
000000000077fcf4	ldurh	w8, [x29, #-0x92]
000000000077fcf8	tst	w25, w8
000000000077fcfc	b.eq	0x77fd84
000000000077fd00	ldr	x11, [x26]
000000000077fd04	cbz	x11, 0x77fd4c
000000000077fd08	ldr	w9, [x23]
000000000077fd0c	mov	x10, x26
000000000077fd10	ldr	w12, [x11, #0x1c]
000000000077fd14	add	x13, x11, #0x8
000000000077fd18	cmp	w12, w9
000000000077fd1c	csel	x12, x13, x11, lo
000000000077fd20	csel	x10, x10, x11, lo
000000000077fd24	ldr	x11, [x12]
000000000077fd28	cbnz	x11, 0x77fd10
000000000077fd2c	cmp	x10, x26
000000000077fd30	b.eq	0x77fd4c
000000000077fd34	ldr	w10, [x10, #0x1c]
000000000077fd38	cmp	w9, w10
000000000077fd3c	b.lo	0x77fd4c
000000000077fd40	ldrh	w9, [x20, #0xe]
000000000077fd44	tst	w9, w25
000000000077fd48	b.eq	0x77fdd4
000000000077fd4c	ldrh	w9, [x20, #0xe]
000000000077fd50	tst	w9, w25
000000000077fd54	b.eq	0x77fdb4
000000000077fd58	tst	w28, w9
000000000077fd5c	b.eq	0x77fde4
000000000077fd60	add	x0, sp, #0x30
000000000077fd64	sub	x1, x29, #0xb0
000000000077fd68	mov	x2, x20
000000000077fd6c	bl	__ZN5Avoid9PointPairC2ERKNS_5PointEPNS_7VertInfE
000000000077fd70	add	x0, sp, #0xc8
000000000077fd74	add	x1, sp, #0x30
000000000077fd78	add	x2, sp, #0x30
000000000077fd7c	bl	__ZNSt3__16__treeIN5Avoid9PointPairENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000077fd80	b	0x77fdd4
000000000077fd84	ldrh	w8, [x20, #0xe]
000000000077fd88	tst	w8, w25
000000000077fd8c	b.eq	0x77fdb4
000000000077fd90	add	x0, sp, #0x30
000000000077fd94	sub	x1, x29, #0xb0
000000000077fd98	mov	x2, x20
000000000077fd9c	bl	__ZN5Avoid9PointPairC2ERKNS_5PointEPNS_7VertInfE
000000000077fda0	add	x0, sp, #0xc8
000000000077fda4	add	x1, sp, #0x30
000000000077fda8	add	x2, sp, #0x30
000000000077fdac	bl	__ZNSt3__16__treeIN5Avoid9PointPairENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000077fdb0	b	0x77fdd4
000000000077fdb4	add	x0, sp, #0x30
000000000077fdb8	sub	x1, x29, #0xb0
000000000077fdbc	mov	x2, x20
000000000077fdc0	bl	__ZN5Avoid9PointPairC2ERKNS_5PointEPNS_7VertInfE
000000000077fdc4	add	x0, sp, #0xc8
000000000077fdc8	add	x1, sp, #0x30
000000000077fdcc	add	x2, sp, #0x30
000000000077fdd0	bl	__ZNSt3__16__treeIN5Avoid9PointPairENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000077fdd4	ldr	x20, [x20, #0x30]
000000000077fdd8	cmp	x20, x21
000000000077fddc	b.ne	0x77fcd8
000000000077fde0	b	0x77fe44
000000000077fde4	tst	w28, w8
000000000077fde8	b.eq	0x77fe10
000000000077fdec	add	x0, sp, #0x30
000000000077fdf0	sub	x1, x29, #0xb0
000000000077fdf4	mov	x2, x20
000000000077fdf8	bl	__ZN5Avoid9PointPairC2ERKNS_5PointEPNS_7VertInfE
000000000077fdfc	add	x0, sp, #0xc8
000000000077fe00	add	x1, sp, #0x30
000000000077fe04	add	x2, sp, #0x30
000000000077fe08	bl	__ZNSt3__16__treeIN5Avoid9PointPairENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000077fe0c	b	0x77fdd4
000000000077fe10	ldr	w8, [x23]
000000000077fe14	ldur	w9, [x29, #-0x98]
000000000077fe18	cmp	w8, w9
000000000077fe1c	b.ne	0x77fdd4
000000000077fe20	add	x0, sp, #0x30
000000000077fe24	sub	x1, x29, #0xb0
000000000077fe28	mov	x2, x20
000000000077fe2c	bl	__ZN5Avoid9PointPairC2ERKNS_5PointEPNS_7VertInfE
000000000077fe30	add	x0, sp, #0xc8
000000000077fe34	add	x1, sp, #0x30
000000000077fe38	add	x2, sp, #0x30
000000000077fe3c	bl	__ZNSt3__16__treeIN5Avoid9PointPairENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000077fe40	b	0x77fdd4
000000000077fe44	add	x8, sp, #0xb0
000000000077fe48	add	x8, x8, #0x8
000000000077fe4c	stp	xzr, xzr, [sp, #0xb8]
000000000077fe50	str	x8, [sp, #0x8]
000000000077fe54	stp	xzr, x8, [sp, #0xa8]
000000000077fe58	add	x8, sp, #0x98
000000000077fe5c	stp	x8, x8, [sp, #0x98]
000000000077fe60	ldr	x28, [sp, #0xc8]
000000000077fe64	ldr	d1, [x19, #0x18]
000000000077fe68	mov	x8, #0x7fefffffffffffff
000000000077fe6c	fmov	d0, x8
000000000077fe70	add	x0, sp, #0x80
000000000077fe74	bl	__ZN5Avoid5PointC1Edd
000000000077fe78	ldr	x8, [sp, #0x28]
000000000077fe7c	cmp	x28, x8
000000000077fe80	b.eq	0x7800c4
000000000077fe84	add	x20, x19, #0x10
000000000077fe88	mov	x26, x28
000000000077fe8c	ldr	x24, [x26, #0x20]
000000000077fe90	ldp	x21, x27, [x24, #0x38]
000000000077fe94	cmp	x21, #0x0
000000000077fe98	ccmp	x21, x19, #0x4, ne
000000000077fe9c	b.eq	0x77ff88
000000000077fea0	mov	x25, x21
000000000077fea4	ldr	d0, [x25, #0x10]!
000000000077fea8	ldp	d1, d2, [x19, #0x10]
000000000077feac	ldp	d3, d4, [sp, #0x80]
000000000077feb0	fsub	d3, d3, d1
000000000077feb4	fsub	d0, d0, d1
000000000077feb8	ldr	d1, [x25, #0x8]
000000000077febc	fsub	d1, d1, d2
000000000077fec0	fsub	d2, d4, d2
000000000077fec4	fneg	d0, d0
000000000077fec8	fmul	d0, d2, d0
000000000077fecc	fmadd	d0, d3, d1, d0
000000000077fed0	fcmp	d0, #0.0
000000000077fed4	b.le	0x77ff88
000000000077fed8	add	x22, x24, #0x10
000000000077fedc	add	x1, sp, #0x80
000000000077fee0	mov	x0, x20
000000000077fee4	mov	x2, x25
000000000077fee8	mov	x3, x22
000000000077feec	bl	__ZN5Avoid16segmentIntersectERKNS_5PointES2_S2_S2_
000000000077fef0	cbz	w0, 0x77ff6c
000000000077fef4	ldr	x27, [x26, #0x20]
000000000077fef8	ldr	d9, [x26, #0x30]
000000000077fefc	add	x23, x26, #0x38
000000000077ff00	mov	x0, x25
000000000077ff04	mov	x1, x23
000000000077ff08	bl	__ZN5Avoid13euclideanDistERKNS_5PointES2_
000000000077ff0c	fmov	d8, d0
000000000077ff10	ldur	q0, [x26, #0x28]
000000000077ff14	str	q0, [sp, #0x10]
000000000077ff18	ldr	q0, [x23]
000000000077ff1c	str	q0, [sp, #0x30]
000000000077ff20	ldr	x8, [x23, #0x10]
000000000077ff24	str	x8, [sp, #0x40]
000000000077ff28	mov	w0, #0x58
000000000077ff2c	bl	0x889298 ; symbol stub for: __Znwm
000000000077ff30	stp	x27, x21, [x0, #0x10]
000000000077ff34	stp	d9, d8, [x0, #0x20]
000000000077ff38	ldr	q0, [sp, #0x30]
000000000077ff3c	ldr	q1, [sp, #0x10]
000000000077ff40	stp	q1, q0, [x0, #0x30]
000000000077ff44	ldr	x8, [sp, #0x40]
000000000077ff48	str	x8, [x0, #0x50]
000000000077ff4c	ldr	x8, [sp, #0x98]
000000000077ff50	add	x9, sp, #0x98
000000000077ff54	stp	x8, x9, [x0]
000000000077ff58	str	x0, [x8, #0x8]
000000000077ff5c	ldr	x8, [sp, #0xa8]
000000000077ff60	add	x8, x8, #0x1
000000000077ff64	str	x0, [sp, #0x98]
000000000077ff68	str	x8, [sp, #0xa8]
000000000077ff6c	movi	d0, #0000000000000000
000000000077ff70	mov	x0, x25
000000000077ff74	mov	x1, x22
000000000077ff78	mov	x2, x20
000000000077ff7c	bl	__ZN5Avoid11pointOnLineERKNS_5PointES2_S2_d
000000000077ff80	tbnz	w0, #0x0, 0x780078
000000000077ff84	b	0x780088
000000000077ff88	cmp	x27, #0x0
000000000077ff8c	ccmp	x27, x19, #0x4, ne
000000000077ff90	b.eq	0x780088
000000000077ff94	mov	x21, x27
000000000077ff98	ldr	d0, [x21, #0x10]!
000000000077ff9c	ldp	d1, d2, [x19, #0x10]
000000000077ffa0	ldp	d3, d4, [sp, #0x80]
000000000077ffa4	fsub	d3, d3, d1
000000000077ffa8	fsub	d0, d0, d1
000000000077ffac	ldr	d1, [x21, #0x8]
000000000077ffb0	fsub	d1, d1, d2
000000000077ffb4	fsub	d2, d4, d2
000000000077ffb8	fneg	d0, d0
000000000077ffbc	fmul	d0, d2, d0
000000000077ffc0	fmadd	d0, d3, d1, d0
000000000077ffc4	fcmp	d0, #0.0
000000000077ffc8	b.le	0x780088
000000000077ffcc	add	x22, x24, #0x10
000000000077ffd0	add	x1, sp, #0x80
000000000077ffd4	mov	x0, x20
000000000077ffd8	mov	x2, x21
000000000077ffdc	mov	x3, x22
000000000077ffe0	bl	__ZN5Avoid16segmentIntersectERKNS_5PointES2_S2_S2_
000000000077ffe4	cbz	w0, 0x780060
000000000077ffe8	ldr	x25, [x26, #0x20]
; ... (truncated 463 instructions)
```

### `Avoid::MinimumTerminalSpanningTree::constructSequential()`

- **符号原名**：`__ZN5Avoid27MinimumTerminalSpanningTree19constructSequentialEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：621 行

```asm
000000000078974c	sub	sp, sp, #0xc0
0000000000789750	stp	d9, d8, [sp, #0x50]
0000000000789754	stp	x28, x27, [sp, #0x60]
0000000000789758	stp	x26, x25, [sp, #0x70]
000000000078975c	stp	x24, x23, [sp, #0x80]
0000000000789760	stp	x22, x21, [sp, #0x90]
0000000000789764	stp	x20, x19, [sp, #0xa0]
0000000000789768	stp	x29, x30, [sp, #0xb0]
000000000078976c	add	x29, sp, #0xb0
0000000000789770	mov	x19, x0
0000000000789774	stp	xzr, xzr, [sp, #0x30]
0000000000789778	str	xzr, [sp, #0x40]
000000000078977c	stp	xzr, xzr, [sp, #0x18]
0000000000789780	str	xzr, [sp, #0x28]
0000000000789784	ldr	x8, [x0]
0000000000789788	add	x0, x8, #0xc8
000000000078978c	bl	__ZN5Avoid11VertInfList3endEv
0000000000789790	mov	x20, x0
0000000000789794	ldr	x8, [x19]
0000000000789798	add	x0, x8, #0xc8
000000000078979c	bl	__ZN5Avoid11VertInfList10connsBeginEv
00000000007897a0	mov	x21, x0
00000000007897a4	cmp	x0, x20
00000000007897a8	b.eq	0x7897d0
00000000007897ac	mov	x22, #0x7fefffffffffffff
00000000007897b0	str	x22, [x21, #0xc0]
00000000007897b4	str	xzr, [x21, #0xa8]
00000000007897b8	mov	x0, x21
00000000007897bc	mov	x1, x21
00000000007897c0	bl	__ZN5Avoid7VertInf11setSPTFRootEPS0_
00000000007897c4	ldr	x21, [x21, #0x30]
00000000007897c8	cmp	x21, x20
00000000007897cc	b.ne	0x7897b0
00000000007897d0	ldr	x25, [x19, #0x10]
00000000007897d4	add	x22, x19, #0x18
00000000007897d8	cmp	x25, x22
00000000007897dc	b.eq	0x7898d8
00000000007897e0	add	x8, sp, #0x30
00000000007897e4	add	x20, x8, #0x10
00000000007897e8	mov	x23, #0x7ffffffffffffff8
00000000007897ec	mov	x24, #0x1fffffffffffffff
00000000007897f0	ldr	x21, [x25, #0x20]
00000000007897f4	str	xzr, [x21, #0xc0]
00000000007897f8	mov	x0, x19
00000000007897fc	mov	x1, x21
0000000000789800	bl	__ZN5Avoid27MinimumTerminalSpanningTree7makeSetEPNS_7VertInfE
0000000000789804	ldp	x8, x9, [sp, #0x38]
0000000000789808	cmp	x8, x9
000000000078980c	b.eq	0x78981c
0000000000789810	str	x21, [x8], #0x8
0000000000789814	str	x8, [sp, #0x38]
0000000000789818	b	0x7898a0
000000000078981c	ldr	x9, [sp, #0x30]
0000000000789820	sub	x8, x8, x9
0000000000789824	asr	x26, x8, #3
0000000000789828	add	x9, x26, #0x1
000000000078982c	lsr	x10, x9, #61
0000000000789830	cbnz	x10, 0x78a05c
0000000000789834	asr	x10, x8, #2
0000000000789838	cmp	x10, x9
000000000078983c	csel	x9, x10, x9, hi
0000000000789840	cmp	x8, x23
0000000000789844	csel	x1, x9, x24, lo
0000000000789848	cbz	x1, 0x789858
000000000078984c	mov	x0, x20
0000000000789850	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid7VertInfEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000789854	b	0x78985c
0000000000789858	mov	x0, #0x0
000000000078985c	add	x9, x0, x26, lsl #3
0000000000789860	mov	x10, x9
0000000000789864	str	x21, [x10], #0x8
0000000000789868	ldp	x11, x8, [sp, #0x30]
000000000078986c	cmp	x8, x11
0000000000789870	b.eq	0x789888
0000000000789874	ldr	x12, [x8, #-0x8]!
0000000000789878	str	x12, [x9, #-0x8]!
000000000078987c	cmp	x8, x11
0000000000789880	b.ne	0x789874
0000000000789884	ldr	x8, [sp, #0x30]
0000000000789888	add	x11, x0, x1, lsl #3
000000000078988c	stp	x9, x10, [sp, #0x30]
0000000000789890	str	x11, [sp, #0x40]
0000000000789894	cbz	x8, 0x7898a0
0000000000789898	mov	x0, x8
000000000078989c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007898a0	ldr	x9, [x25, #0x8]
00000000007898a4	cbz	x9, 0x7898b8
00000000007898a8	mov	x8, x9
00000000007898ac	ldr	x9, [x9]
00000000007898b0	cbnz	x9, 0x7898a8
00000000007898b4	b	0x7898cc
00000000007898b8	ldr	x8, [x25, #0x10]
00000000007898bc	ldr	x9, [x8]
00000000007898c0	cmp	x9, x25
00000000007898c4	mov	x25, x8
00000000007898c8	b.ne	0x7898b8
00000000007898cc	mov	x25, x8
00000000007898d0	cmp	x8, x22
00000000007898d4	b.ne	0x7897f0
00000000007898d8	ldp	x24, x8, [sp, #0x30]
00000000007898dc	sub	x9, x8, x24
00000000007898e0	cmp	x9, #0x9
00000000007898e4	b.lt	0x789920
00000000007898e8	asr	x20, x9, #3
00000000007898ec	sub	x8, x20, #0x2
00000000007898f0	lsr	x8, x8, #1
00000000007898f4	add	x22, x8, #0x1
00000000007898f8	add	x21, x24, x8, lsl #3
00000000007898fc	add	x1, sp, #0x48
0000000000789900	mov	x0, x24
0000000000789904	mov	x2, x20
0000000000789908	mov	x3, x21
000000000078990c	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN5Avoid14HeapCmpVertInfENS_11__wrap_iterIPPNS2_7VertInfEEEEEvT1_OT0_NS_15iterator_traitsISA_E15difference_typeESA_
0000000000789910	sub	x21, x21, #0x8
0000000000789914	sub	x22, x22, #0x1
0000000000789918	cbnz	x22, 0x7898fc
000000000078991c	ldp	x24, x8, [sp, #0x30]
0000000000789920	cmp	x24, x8
0000000000789924	b.eq	0x789e3c
0000000000789928	adrp	x9, 484 ; 0x96d000
000000000078992c	add	x9, x9, #0x784
0000000000789930	ldrh	w28, [x9]
0000000000789934	add	x20, x19, #0x124
0000000000789938	add	x10, x19, #0xa0
000000000078993c	add	x9, sp, #0x30
0000000000789940	add	x9, x9, #0x10
0000000000789944	str	x9, [sp]
0000000000789948	add	x9, sp, #0x18
000000000078994c	add	x9, x9, #0x10
0000000000789950	stp	x9, x10, [sp, #0x8]
0000000000789954	ldr	x23, [x24]
0000000000789958	sub	x9, x8, x24
000000000078995c	cmp	x9, #0x9
0000000000789960	b.lt	0x789a08
0000000000789964	mov	x11, #0x0
0000000000789968	asr	x9, x9, #3
000000000078996c	sub	x10, x9, #0x2
0000000000789970	lsr	x10, x10, #1
0000000000789974	mov	x1, x24
0000000000789978	mov	x12, x1
000000000078997c	add	x13, x1, x11, lsl #3
0000000000789980	add	x1, x13, #0x8
0000000000789984	lsl	x13, x11, #1
0000000000789988	mov	w14, #0x1
000000000078998c	bfi	x14, x11, #1, #63
0000000000789990	mov	x11, x14
0000000000789994	add	x13, x13, #0x2
0000000000789998	cmp	x13, x9
000000000078999c	b.ge	0x7899c4
00000000007899a0	ldr	x15, [x1]
00000000007899a4	mov	x14, x1
00000000007899a8	ldr	x16, [x14, #0x8]!
00000000007899ac	ldr	d0, [x15, #0xc0]
00000000007899b0	ldr	d1, [x16, #0xc0]
00000000007899b4	fcmp	d0, d1
00000000007899b8	b.le	0x7899c4
00000000007899bc	mov	x1, x14
00000000007899c0	mov	x11, x13
00000000007899c4	ldr	x13, [x1]
00000000007899c8	str	x13, [x12]
00000000007899cc	cmp	x11, x10
00000000007899d0	b.le	0x789978
00000000007899d4	sub	x8, x8, #0x8
00000000007899d8	cmp	x1, x8
00000000007899dc	b.eq	0x789a04
00000000007899e0	ldr	x9, [x8]
00000000007899e4	str	x9, [x1], #0x8
00000000007899e8	str	x23, [x8]
00000000007899ec	sub	x8, x1, x24
00000000007899f0	asr	x3, x8, #3
00000000007899f4	add	x2, sp, #0x48
00000000007899f8	mov	x0, x24
00000000007899fc	bl	__ZNSt3__19__sift_upB8ue170006INS_17_ClassicAlgPolicyERN5Avoid14HeapCmpVertInfENS_11__wrap_iterIPPNS2_7VertInfEEEEEvT1_SA_OT0_NS_15iterator_traitsISA_E15difference_typeE
0000000000789a00	b	0x789a08
0000000000789a04	str	x23, [x1]
0000000000789a08	ldr	x8, [sp, #0x38]
0000000000789a0c	sub	x8, x8, #0x8
0000000000789a10	str	x8, [sp, #0x38]
0000000000789a14	ldrb	w9, [x19, #0x8]
0000000000789a18	add	x10, x23, #0x48
0000000000789a1c	add	x11, x23, #0x68
0000000000789a20	cmp	w9, #0x0
0000000000789a24	csel	x22, x10, x11, eq
0000000000789a28	ldr	x21, [x22, #0x8]
0000000000789a2c	cmp	x21, x22
0000000000789a30	b.eq	0x789e30
0000000000789a34	mov	x24, #0x0
0000000000789a38	add	x25, x23, #0x10
0000000000789a3c	ldr	x0, [x21, #0x10]
0000000000789a40	mov	x1, x23
0000000000789a44	bl	__ZNK5Avoid7EdgeInf9otherVertEPKNS_7VertInfE
0000000000789a48	mov	x26, x0
0000000000789a4c	ldrh	w8, [x0, #0xe]
0000000000789a50	tst	w28, w8
0000000000789a54	b.ne	0x789a64
0000000000789a58	ldrh	w8, [x23, #0xe]
0000000000789a5c	tst	w8, w28
0000000000789a60	b.eq	0x789bc4
0000000000789a64	fmov	d8, #1.00000000
0000000000789a68	ldr	x8, [x23, #0xa8]
0000000000789a6c	cmp	x8, x26
0000000000789a70	b.eq	0x789db4
0000000000789a74	cbz	x8, 0x789a84
0000000000789a78	ldr	x8, [x8, #0xa8]
0000000000789a7c	cmp	x8, x26
0000000000789a80	b.eq	0x789db4
0000000000789a84	mov	x0, x23
0000000000789a88	bl	__ZNK5Avoid7VertInf8sptfRootEv
0000000000789a8c	mov	x27, x0
0000000000789a90	mov	x0, x26
0000000000789a94	bl	__ZNK5Avoid7VertInf8sptfRootEv
0000000000789a98	cmp	x27, x0
0000000000789a9c	b.eq	0x789db4
0000000000789aa0	ldr	d9, [x23, #0xc0]
0000000000789aa4	mov	x0, x19
0000000000789aa8	mov	x1, x23
0000000000789aac	mov	x2, x26
0000000000789ab0	bl	__ZN5Avoid27MinimumTerminalSpanningTree19connectsWithoutBendEPNS_7VertInfES2_
0000000000789ab4	tbz	w0, #0x0, 0x789b34
0000000000789ab8	fadd	d8, d8, d9
0000000000789abc	ldr	d0, [x26, #0xc0]
0000000000789ac0	fcmp	d8, d0
0000000000789ac4	b.pl	0x789ad8
0000000000789ac8	mov	x0, x26
0000000000789acc	bl	__ZNK5Avoid7VertInf8sptfRootEv
0000000000789ad0	cmp	x0, x26
0000000000789ad4	b.eq	0x789c14
0000000000789ad8	mov	x0, x19
0000000000789adc	mov	x1, x26
0000000000789ae0	mov	x2, x23
0000000000789ae4	bl	__ZN5Avoid27MinimumTerminalSpanningTree19connectsWithoutBendEPNS_7VertInfES2_
0000000000789ae8	movi	d0, #0000000000000000
0000000000789aec	tbnz	w0, #0x0, 0x789af4
0000000000789af0	ldr	d0, [x19, #0x68]
0000000000789af4	ldr	x0, [x21, #0x10]
0000000000789af8	ldp	x8, x9, [x0, #0x28]
0000000000789afc	ldr	d1, [x8, #0xc0]
0000000000789b00	ldr	d2, [x9, #0xc0]
0000000000789b04	ldr	d3, [x0, #0x60]
0000000000789b08	fadd	d1, d1, d2
0000000000789b0c	fadd	d0, d0, d1
0000000000789b10	fadd	d0, d3, d0
0000000000789b14	bl	__ZN5Avoid7EdgeInf11setMtstDistEd
0000000000789b18	ldp	x8, x9, [sp, #0x20]
0000000000789b1c	cmp	x8, x9
0000000000789b20	b.eq	0x789bd0
0000000000789b24	ldr	x9, [x21, #0x10]
0000000000789b28	str	x9, [x8], #0x8
0000000000789b2c	str	x8, [sp, #0x20]
0000000000789b30	b	0x789db4
; ... (truncated 371 instructions)
```

### `Avoid::buildOrthogonalNudgingSegments(Avoid::Router*, unsigned long, std::__1::list<Avoid::ShiftSegment*, std::__1::allocator<Avoid::ShiftSegment*>>&)`

- **符号原名**：`__ZN5AvoidL30buildOrthogonalNudgingSegmentsEPNS_6RouterEmRNSt3__14listIPNS_12ShiftSegmentENS2_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：596 行

```asm
0000000000772894	sub	sp, sp, #0x170
0000000000772898	stp	d15, d14, [sp, #0xd0]
000000000077289c	stp	d13, d12, [sp, #0xe0]
00000000007728a0	stp	d11, d10, [sp, #0xf0]
00000000007728a4	stp	d9, d8, [sp, #0x100]
00000000007728a8	stp	x28, x27, [sp, #0x110]
00000000007728ac	stp	x26, x25, [sp, #0x120]
00000000007728b0	stp	x24, x23, [sp, #0x130]
00000000007728b4	stp	x22, x21, [sp, #0x140]
00000000007728b8	stp	x20, x19, [sp, #0x150]
00000000007728bc	stp	x29, x30, [sp, #0x160]
00000000007728c0	add	x29, sp, #0x160
00000000007728c4	mov	x20, x2
00000000007728c8	mov	x21, x1
00000000007728cc	mov	x19, x0
00000000007728d0	mov	w1, #0x0
00000000007728d4	bl	__ZNK5Avoid6Router16routingParameterENS_16RoutingParameterE
00000000007728d8	fcmp	d0, #0.0
00000000007728dc	b.eq	0x7730d8
00000000007728e0	mov	x0, x19
00000000007728e4	mov	w1, #0x0
00000000007728e8	bl	__ZNK5Avoid6Router13routingOptionENS_13RoutingOptionE
00000000007728ec	str	w0, [sp, #0x34]
00000000007728f0	str	x20, [sp, #0x28]
00000000007728f4	cbz	w0, 0x772a34
00000000007728f8	ldr	x23, [x19, #0x18]
00000000007728fc	add	x22, sp, #0x90
0000000000772900	add	x0, sp, #0x90
0000000000772904	mov	x1, x23
0000000000772908	bl	__ZNSt3__16vectorINS_4pairIN5Avoid5PointES3_EENS_9allocatorIS4_EEEC2Em
000000000077290c	ldp	x9, x8, [sp, #0x90]
0000000000772910	str	x8, [sp, #0x10]
0000000000772914	str	x9, [sp, #0x20]
0000000000772918	cbz	x23, 0x772a3c
000000000077291c	mov	x20, #0x0
0000000000772920	add	x8, x19, #0x10
0000000000772924	add	x28, x22, #0x18
0000000000772928	add	x9, sp, #0x60
000000000077292c	adrp	x24, 614 ; 0x9d8000
0000000000772930	add	x24, x24, #0xa10
0000000000772934	add	x25, x9, #0x18
0000000000772938	ldr	x26, [x8]
000000000077293c	ldr	x22, [x26, #0x10]
0000000000772940	cbz	x22, 0x772a20
0000000000772944	mov	x0, x22
0000000000772948	mov	x1, x24
000000000077294c	adrp	x2, 614 ; 0x9d8000
0000000000772950	add	x2, x2, #0x410
0000000000772954	mov	x3, #0x0
0000000000772958	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000077295c	mov	x27, x0
0000000000772960	mov	x0, x22
0000000000772964	mov	x1, x24
0000000000772968	adrp	x2, 614 ; 0x9d8000
000000000077296c	add	x2, x2, #0xae0
0000000000772970	mov	x3, #0x0
0000000000772974	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000772978	cbz	x27, 0x7729d0
000000000077297c	mov	x0, x27
0000000000772980	bl	__ZNK5Avoid8ShapeRef7polygonEv
0000000000772984	add	x8, sp, #0x90
0000000000772988	movi	d0, #0000000000000000
000000000077298c	bl	__ZNK5Avoid16PolygonInterface17offsetBoundingBoxEd
0000000000772990	ldr	q0, [x28]
0000000000772994	str	q0, [x25]
0000000000772998	ldr	x8, [x28, #0x10]
000000000077299c	str	x8, [x25, #0x10]
00000000007729a0	ldr	x8, [sp, #0x20]
00000000007729a4	mov	w9, #0x30
00000000007729a8	madd	x8, x20, x9, x8
00000000007729ac	ldrh	w9, [sp, #0xa4]
00000000007729b0	ldr	w10, [sp, #0xa0]
00000000007729b4	ldr	q1, [sp, #0x90]
00000000007729b8	str	q1, [x8]
00000000007729bc	str	w10, [x8, #0x10]
00000000007729c0	strh	w9, [x8, #0x14]
00000000007729c4	stur	q0, [x8, #0x18]
00000000007729c8	ldur	x9, [x25, #0xe]
00000000007729cc	b	0x772a1c
00000000007729d0	cbz	x0, 0x772a20
00000000007729d4	ldr	x8, [x0]
00000000007729d8	ldr	x9, [x8, #0x10]
00000000007729dc	add	x8, sp, #0x60
00000000007729e0	blr	x9
00000000007729e4	ldr	q0, [sp, #0x60]
00000000007729e8	str	q0, [x28]
00000000007729ec	ldr	x8, [sp, #0x70]
00000000007729f0	str	x8, [x28, #0x10]
00000000007729f4	ldr	x8, [sp, #0x20]
00000000007729f8	mov	w9, #0x30
00000000007729fc	madd	x8, x20, x9, x8
0000000000772a00	ldrh	w9, [sp, #0x74]
0000000000772a04	ldr	w10, [sp, #0x70]
0000000000772a08	str	w10, [x8, #0x10]
0000000000772a0c	strh	w9, [x8, #0x14]
0000000000772a10	str	q0, [x8]
0000000000772a14	stur	q0, [x8, #0x18]
0000000000772a18	ldur	x9, [x28, #0xe]
0000000000772a1c	stur	x9, [x8, #0x26]
0000000000772a20	add	x8, x26, #0x8
0000000000772a24	add	w20, w20, #0x1
0000000000772a28	cmp	x23, x20
0000000000772a2c	b.hi	0x772938
0000000000772a30	b	0x772a3c
0000000000772a34	str	xzr, [sp, #0x10]
0000000000772a38	str	xzr, [sp, #0x20]
0000000000772a3c	add	x8, x19, #0x20
0000000000772a40	ldr	x10, [x19, #0x28]
0000000000772a44	str	x8, [sp, #0x18]
0000000000772a48	cmp	x10, x8
0000000000772a4c	b.eq	0x7730cc
0000000000772a50	mvn	w8, w21
0000000000772a54	and	x23, x8, #0x1
0000000000772a58	ldr	x8, [sp, #0x10]
0000000000772a5c	ldr	x9, [sp, #0x20]
0000000000772a60	sub	x8, x8, x9
0000000000772a64	mov	x9, #-0x5555555555555556
0000000000772a68	movk	x9, #0xaaab
0000000000772a6c	movk	x9, #0x2aaa, lsl #48
0000000000772a70	smulh	x8, x8, x9
0000000000772a74	asr	x9, x8, #3
0000000000772a78	add	x8, x9, x8, lsr #63
0000000000772a7c	cmp	x8, #0x1
0000000000772a80	csinc	x8, x8, xzr, hi
0000000000772a84	str	x8, [sp, #0x8]
0000000000772a88	mov	w20, #0x18
0000000000772a8c	adrp	x8, 507 ; 0x96d000
0000000000772a90	ldr	d10, [x8, #0x4c0]
0000000000772a94	adrp	x8, 507 ; 0x96d000
0000000000772a98	ldr	d11, [x8, #0x4c8]
0000000000772a9c	fmov	d12, #-15.00000000
0000000000772aa0	fmov	d13, #15.00000000
0000000000772aa4	str	x10, [sp, #0x38]
0000000000772aa8	ldr	x0, [x10, #0x10]
0000000000772aac	bl	__ZNK5Avoid7ConnRef11routingTypeEv
0000000000772ab0	cmp	w0, #0x2
0000000000772ab4	b.ne	0x7730b8
0000000000772ab8	ldr	x8, [sp, #0x38]
0000000000772abc	ldr	x0, [x8, #0x10]
0000000000772ac0	bl	__ZN5Avoid7ConnRef12displayRouteEv
0000000000772ac4	mov	x24, x0
0000000000772ac8	mov	w25, #0x1
0000000000772acc	ldr	x8, [x24]
0000000000772ad0	ldr	x8, [x8, #0x20]
0000000000772ad4	mov	x0, x24
0000000000772ad8	blr	x8
0000000000772adc	cmp	x25, x0
0000000000772ae0	b.hs	0x7730b8
0000000000772ae4	sub	x19, x25, #0x1
0000000000772ae8	ldr	x8, [x24, #0x10]
0000000000772aec	madd	x0, x19, x20, x8
0000000000772af0	mov	x1, x21
0000000000772af4	bl	__ZN5Avoid5PointixEm
0000000000772af8	ldr	d8, [x0]
0000000000772afc	ldr	x8, [x24, #0x10]
0000000000772b00	madd	x0, x25, x20, x8
0000000000772b04	mov	x1, x21
0000000000772b08	bl	__ZN5Avoid5PointixEm
0000000000772b0c	ldr	d0, [x0]
0000000000772b10	fcmp	d8, d0
0000000000772b14	b.ne	0x772dec
0000000000772b18	ldr	x8, [x24, #0x10]
0000000000772b1c	madd	x0, x19, x20, x8
0000000000772b20	mov	x1, x23
0000000000772b24	bl	__ZN5Avoid5PointixEm
0000000000772b28	ldr	d8, [x0]
0000000000772b2c	ldr	x8, [x24, #0x10]
0000000000772b30	madd	x0, x25, x20, x8
0000000000772b34	mov	x1, x23
0000000000772b38	bl	__ZN5Avoid5PointixEm
0000000000772b3c	ldr	d0, [x0]
0000000000772b40	fcmp	d8, d0
0000000000772b44	b.eq	0x772dec
0000000000772b48	ldr	x8, [x24, #0x10]
0000000000772b4c	madd	x0, x19, x20, x8
0000000000772b50	mov	x1, x23
0000000000772b54	bl	__ZN5Avoid5PointixEm
0000000000772b58	ldr	d8, [x0]
0000000000772b5c	ldr	x8, [x24, #0x10]
0000000000772b60	madd	x0, x25, x20, x8
0000000000772b64	mov	x1, x23
0000000000772b68	bl	__ZN5Avoid5PointixEm
0000000000772b6c	ldr	d0, [x0]
0000000000772b70	fcmp	d8, d0
0000000000772b74	csel	x8, x19, x25, gt
0000000000772b78	str	x8, [sp, #0x40]
0000000000772b7c	csel	x27, x25, x19, gt
0000000000772b80	add	x8, sp, #0x90
0000000000772b84	mov	x0, x24
0000000000772b88	mov	x1, x19
0000000000772b8c	mov	w2, #0x0
0000000000772b90	bl	__ZNK5Avoid7Polygon20checkpointsOnSegmentEmi
0000000000772b94	sub	x28, x25, #0x2
0000000000772b98	add	x8, sp, #0x60
0000000000772b9c	mov	x0, x24
0000000000772ba0	mov	x1, x28
0000000000772ba4	mov	w2, #-0x1
0000000000772ba8	bl	__ZNK5Avoid7Polygon20checkpointsOnSegmentEmi
0000000000772bac	add	x8, sp, #0x48
0000000000772bb0	mov	x0, x24
0000000000772bb4	mov	x1, x25
0000000000772bb8	mov	w2, #0x1
0000000000772bbc	bl	__ZNK5Avoid7Polygon20checkpointsOnSegmentEmi
0000000000772bc0	ldp	x9, x8, [sp, #0x90]
0000000000772bc4	cmp	x8, x9
0000000000772bc8	cset	w8, eq
0000000000772bcc	ldr	w9, [sp, #0x34]
0000000000772bd0	orr	w8, w8, w9
0000000000772bd4	tbz	w8, #0x0, 0x772d44
0000000000772bd8	ldr	x8, [x24, #0x10]
0000000000772bdc	madd	x0, x25, x20, x8
0000000000772be0	mov	x1, x21
0000000000772be4	bl	__ZN5Avoid5PointixEm
0000000000772be8	cmp	x25, #0x1
0000000000772bec	b.eq	0x772c10
0000000000772bf0	ldr	d14, [x0]
0000000000772bf4	ldr	x8, [x24]
0000000000772bf8	ldr	x8, [x8, #0x20]
0000000000772bfc	mov	x0, x24
0000000000772c00	blr	x8
0000000000772c04	add	x26, x25, #0x1
0000000000772c08	cmp	x26, x0
0000000000772c0c	b.ne	0x772df4
0000000000772c10	ldr	w8, [sp, #0x34]
0000000000772c14	cbz	w8, 0x772d70
0000000000772c18	fmov	d8, d11
0000000000772c1c	fmov	d9, d10
0000000000772c20	ldr	x8, [sp, #0x10]
0000000000772c24	ldr	x9, [sp, #0x20]
0000000000772c28	cmp	x8, x9
0000000000772c2c	b.eq	0x772cd0
0000000000772c30	mov	w22, #0x0
0000000000772c34	ldr	x28, [sp, #0x20]
0000000000772c38	ldr	x26, [sp, #0x8]
0000000000772c3c	fmov	d8, d11
0000000000772c40	fmov	d9, d10
0000000000772c44	mov	x0, x28
0000000000772c48	mov	x1, x21
0000000000772c4c	bl	__ZN5Avoid5PointixEm
0000000000772c50	ldr	d14, [x0]
0000000000772c54	add	x0, x28, #0x18
0000000000772c58	mov	x1, x21
0000000000772c5c	bl	__ZN5Avoid5PointixEm
0000000000772c60	ldr	d15, [x0]
0000000000772c64	ldr	x8, [x24, #0x10]
0000000000772c68	madd	x0, x19, x20, x8
0000000000772c6c	mov	x1, x28
0000000000772c70	bl	__ZN5AvoidL16insideRectBoundsERKNS_5PointERKNSt3__14pairIS0_S0_EE
0000000000772c74	fcmp	d8, d14
0000000000772c78	fcsel	d0, d14, d8, mi
; ... (truncated 346 instructions)
```

### `Avoid::cost(Avoid::ConnRef*, double, Avoid::VertInf*, Avoid::VertInf*, Avoid::ANode*)`

- **符号原名**：`__ZN5AvoidL4costEPNS_7ConnRefEdPNS_7VertInfES3_PNS_5ANodeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：588 行

```asm
000000000077b744	stp	d15, d14, [sp, #-0xa0]!
000000000077b748	stp	d13, d12, [sp, #0x10]
000000000077b74c	stp	d11, d10, [sp, #0x20]
000000000077b750	stp	d9, d8, [sp, #0x30]
000000000077b754	stp	x28, x27, [sp, #0x40]
000000000077b758	stp	x26, x25, [sp, #0x50]
000000000077b75c	stp	x24, x23, [sp, #0x60]
000000000077b760	stp	x22, x21, [sp, #0x70]
000000000077b764	stp	x20, x19, [sp, #0x80]
000000000077b768	stp	x29, x30, [sp, #0x90]
000000000077b76c	add	x29, sp, #0x90
000000000077b770	sub	sp, sp, #0x1a0
000000000077b774	mov	x22, x3
000000000077b778	str	x2, [sp, #0x20]
000000000077b77c	mov	x23, x1
000000000077b780	fmov	d8, d0
000000000077b784	mov	x19, x0
000000000077b788	bl	__ZNK5Avoid7ConnRef11routingTypeEv
000000000077b78c	str	w0, [sp, #0x28]
000000000077b790	cbz	x22, 0x77b8b0
000000000077b794	ldr	x20, [x22]
000000000077b798	sub	x0, x29, #0xf0
000000000077b79c	bl	__ZN5Avoid7PolygonC1Ev
000000000077b7a0	ldr	x21, [x23]
000000000077b7a4	cbz	x20, 0x77b8bc
000000000077b7a8	mov	x0, x21
000000000077b7ac	mov	w1, #0x1
000000000077b7b0	bl	__ZNK5Avoid6Router16routingParameterENS_16RoutingParameterE
000000000077b7b4	fmov	d10, d0
000000000077b7b8	mov	x0, x21
000000000077b7bc	mov	w1, #0x0
000000000077b7c0	bl	__ZNK5Avoid6Router16routingParameterENS_16RoutingParameterE
000000000077b7c4	fmov	d9, d0
000000000077b7c8	fcmp	d10, #0.0
000000000077b7cc	b.gt	0x77b7d8
000000000077b7d0	fcmp	d9, #0.0
000000000077b7d4	b.le	0x77b8bc
000000000077b7d8	ldp	d0, d1, [x20, #0x10]
000000000077b7dc	ldp	d12, d13, [x23, #0x10]
000000000077b7e0	adrp	x20, 477 ; 0x958000
000000000077b7e4	ldr	d11, [x20, #0x3d0]
000000000077b7e8	fcmp	d0, d12
000000000077b7ec	fccmp	d1, d13, #0x0, eq
000000000077b7f0	fmov	d2, d11
000000000077b7f4	b.eq	0x77b858
000000000077b7f8	ldr	x8, [sp, #0x20]
000000000077b7fc	ldp	d14, d15, [x8, #0x10]
000000000077b800	fcmp	d12, d14
000000000077b804	b.ne	0x77b814
000000000077b808	fcmp	d13, d15
000000000077b80c	fmov	d2, d11
000000000077b810	b.eq	0x77b858
000000000077b814	fsub	d0, d0, d12
000000000077b818	fsub	d1, d1, d13
000000000077b81c	add	x0, sp, #0x30
000000000077b820	bl	__ZN5Avoid5PointC1Edd
000000000077b824	fsub	d0, d14, d12
000000000077b828	fsub	d1, d15, d13
000000000077b82c	add	x0, sp, #0xe8
000000000077b830	bl	__ZN5Avoid5PointC1Edd
000000000077b834	ldp	d1, d2, [sp, #0x30]
000000000077b838	ldp	d4, d3, [sp, #0xe8]
000000000077b83c	fneg	d0, d2
000000000077b840	fmul	d0, d4, d0
000000000077b844	fmadd	d0, d1, d3, d0
000000000077b848	fmul	d2, d3, d2
000000000077b84c	fmadd	d1, d1, d4, d2
000000000077b850	bl	0x889424 ; symbol stub for: _atan2
000000000077b854	fabs	d2, d0
000000000077b858	fsub	d11, d11, d2
000000000077b85c	fcmp	d11, #0.0
000000000077b860	ldr	w8, [sp, #0x28]
000000000077b864	ccmp	w8, #0x2, #0x4, gt
000000000077b868	b.eq	0x77b898
000000000077b86c	fmov	d0, #10.00000000
000000000077b870	fmul	d0, d11, d0
000000000077b874	ldr	d1, [x20, #0x3d0]
000000000077b878	fdiv	d12, d0, d1
000000000077b87c	fmov	d0, #1.00000000
000000000077b880	fadd	d0, d12, d0
000000000077b884	bl	0x889634 ; symbol stub for: _log10
000000000077b888	fmul	d0, d12, d0
000000000077b88c	fmov	d1, #10.50000000
000000000077b890	fdiv	d0, d0, d1
000000000077b894	fmadd	d8, d10, d0, d8
000000000077b898	ldr	d0, [x20, #0x3d0]
000000000077b89c	fcmp	d11, d0
000000000077b8a0	b.ne	0x77bf78
000000000077b8a4	fmov	d0, #2.00000000
000000000077b8a8	fmadd	d8, d9, d0, d8
000000000077b8ac	b	0x77b8bc
000000000077b8b0	sub	x0, x29, #0xf0
000000000077b8b4	bl	__ZN5Avoid7PolygonC1Ev
000000000077b8b8	ldr	x21, [x23]
000000000077b8bc	mov	x0, x21
000000000077b8c0	mov	w1, #0x3
000000000077b8c4	bl	__ZNK5Avoid6Router16routingParameterENS_16RoutingParameterE
000000000077b8c8	ldrb	w8, [x21, #0x10a]
000000000077b8cc	stp	x23, x21, [sp, #0x8]
000000000077b8d0	str	x22, [sp]
000000000077b8d4	cbz	w8, 0x77bb68
000000000077b8d8	ldr	x8, [x21, #0x48]
000000000077b8dc	cbz	x8, 0x77bb68
000000000077b8e0	fmov	d9, d0
000000000077b8e4	fcmp	d0, #0.0
000000000077b8e8	b.le	0x77bb68
000000000077b8ec	sub	x0, x29, #0xf0
000000000077b8f0	bl	__ZNK5Avoid7Polygon5emptyEv
000000000077b8f4	cbz	w0, 0x77b90c
000000000077b8f8	sub	x0, x29, #0xf0
000000000077b8fc	mov	x1, x23
000000000077b900	ldr	x2, [sp, #0x20]
000000000077b904	mov	x3, x22
000000000077b908	bl	__ZN5AvoidL20constructPolygonPathERNS_7PolygonEPNS_7VertInfES3_PNS_5ANodeE
000000000077b90c	add	x20, x21, #0x38
000000000077b910	ldr	x24, [x21, #0x40]
000000000077b914	cmp	x24, x20
000000000077b918	b.eq	0x77bb68
000000000077b91c	add	x8, sp, #0xe8
000000000077b920	add	x25, x8, #0x10
000000000077b924	add	x26, x8, #0x28
000000000077b928	add	x27, x8, #0x40
000000000077b92c	add	x8, sp, #0x90
000000000077b930	add	x28, x8, #0x10
000000000077b934	add	x22, x8, #0x28
000000000077b938	add	x23, x8, #0x40
000000000077b93c	adrp	x8, 605 ; 0x9d8000
000000000077b940	add	x8, x8, #0x580
000000000077b944	add	x8, x8, #0x10
000000000077b948	str	x8, [sp, #0x18]
000000000077b94c	ldr	x0, [x24, #0x10]
000000000077b950	ldr	w8, [sp, #0x28]
000000000077b954	cmp	w8, #0x2
000000000077b958	b.ne	0x77b9d4
000000000077b95c	bl	__ZN5Avoid10ClusterRef18rectangularPolygonEv
000000000077b960	mov	x21, x0
000000000077b964	ldr	x8, [sp, #0x18]
000000000077b968	str	x8, [sp, #0xe8]
000000000077b96c	ldr	w8, [x0, #0x8]
000000000077b970	str	w8, [sp, #0xf0]
000000000077b974	stp	xzr, xzr, [x25, #0x8]
000000000077b978	str	xzr, [x25]
000000000077b97c	ldp	x1, x2, [x0, #0x10]
000000000077b980	sub	x8, x2, x1
000000000077b984	asr	x8, x8, #3
000000000077b988	mov	x9, #-0x5555555555555556
000000000077b98c	movk	x9, #0xaaab
000000000077b990	mul	x3, x8, x9
000000000077b994	mov	x0, x25
000000000077b998	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000077b99c	stp	xzr, xzr, [x26, #0x8]
000000000077b9a0	str	xzr, [x26]
000000000077b9a4	ldp	x1, x2, [x21, #0x28]
000000000077b9a8	sub	x3, x2, x1
000000000077b9ac	mov	x0, x26
000000000077b9b0	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE16__init_with_sizeB8ue170006IPcS5_EEvT_T0_m
000000000077b9b4	stp	xzr, xzr, [x27, #0x8]
000000000077b9b8	str	xzr, [x27]
000000000077b9bc	ldp	x1, x2, [x21, #0x40]
000000000077b9c0	sub	x8, x2, x1
000000000077b9c4	asr	x3, x8, #5
000000000077b9c8	mov	x0, x27
000000000077b9cc	bl	__ZNSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
000000000077b9d0	b	0x77b9e4
000000000077b9d4	bl	__ZN5Avoid10ClusterRef7polygonEv
000000000077b9d8	mov	x1, x0
000000000077b9dc	add	x0, sp, #0xe8
000000000077b9e0	bl	__ZN5Avoid7PolygonC1ERKNS_16PolygonInterfaceE
000000000077b9e4	add	x0, sp, #0xe8
000000000077b9e8	bl	__ZNK5Avoid7Polygon4sizeEv
000000000077b9ec	cmp	x0, #0x3
000000000077b9f0	b.lo	0x77bb1c
000000000077b9f4	mov	x21, #-0x1
000000000077b9f8	add	x0, sp, #0xe8
000000000077b9fc	bl	__ZNK5Avoid7Polygon4sizeEv
000000000077ba00	add	x21, x21, #0x1
000000000077ba04	cmp	x21, x0
000000000077ba08	b.lo	0x77b9f8
000000000077ba0c	adrp	x8, 605 ; 0x9d8000
000000000077ba10	add	x8, x8, #0x580
000000000077ba14	add	x8, x8, #0x10
000000000077ba18	str	x8, [sp, #0x90]
000000000077ba1c	ldur	w8, [x29, #-0xe8]
000000000077ba20	str	w8, [sp, #0x98]
000000000077ba24	stp	xzr, xzr, [x28, #0x8]
000000000077ba28	str	xzr, [x28]
000000000077ba2c	ldp	x1, x2, [x29, #-0xe0]
000000000077ba30	sub	x8, x2, x1
000000000077ba34	asr	x8, x8, #3
000000000077ba38	mov	x9, #-0x5555555555555556
000000000077ba3c	movk	x9, #0xaaab
000000000077ba40	mul	x3, x8, x9
000000000077ba44	mov	x0, x28
000000000077ba48	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000077ba4c	stp	xzr, xzr, [x22]
000000000077ba50	str	xzr, [x22, #0x10]
000000000077ba54	ldp	x1, x2, [x29, #-0xc8]
000000000077ba58	sub	x3, x2, x1
000000000077ba5c	mov	x0, x22
000000000077ba60	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE16__init_with_sizeB8ue170006IPcS5_EEvT_T0_m
000000000077ba64	stp	xzr, xzr, [x23]
000000000077ba68	str	xzr, [x23, #0x10]
000000000077ba6c	ldp	x1, x2, [x29, #-0xb0]
000000000077ba70	sub	x8, x2, x1
000000000077ba74	asr	x3, x8, #5
000000000077ba78	mov	x0, x23
000000000077ba7c	bl	__ZNSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
000000000077ba80	mov	x0, x19
000000000077ba84	bl	__ZNK5Avoid7ConnRef3dstEv
000000000077ba88	mov	x21, x0
000000000077ba8c	add	x0, sp, #0x30
000000000077ba90	add	x1, sp, #0xe8
000000000077ba94	add	x3, sp, #0x90
000000000077ba98	mov	w2, #0x0
000000000077ba9c	mov	x4, #0x0
000000000077baa0	mov	x5, #0x0
000000000077baa4	bl	__ZN5Avoid18ConnectorCrossingsC1ERNS_7PolygonEbS2_PNS_7ConnRefES4_
000000000077baa8	mov	w8, #0x1
000000000077baac	strb	w8, [sp, #0x48]
000000000077bab0	sub	x0, x29, #0xf0
000000000077bab4	bl	__ZNK5Avoid7Polygon4sizeEv
000000000077bab8	ldr	x8, [sp, #0x20]
000000000077babc	cmp	x21, x8
000000000077bac0	cset	w2, eq
000000000077bac4	sub	x1, x0, #0x1
000000000077bac8	add	x0, sp, #0x30
000000000077bacc	bl	__ZN5Avoid18ConnectorCrossings15countForSegmentEmb
000000000077bad0	ldr	s10, [sp, #0x60]
000000000077bad4	adrp	x8, 605 ; 0x9d8000
000000000077bad8	add	x8, x8, #0x580
000000000077badc	add	x8, x8, #0x10
000000000077bae0	str	x8, [sp, #0x90]
000000000077bae4	ldr	x0, [sp, #0xd0]
000000000077bae8	cbz	x0, 0x77baf4
000000000077baec	str	x0, [sp, #0xd8]
000000000077baf0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000077baf4	ldr	x0, [sp, #0xb8]
000000000077baf8	cbz	x0, 0x77bb04
000000000077bafc	str	x0, [sp, #0xc0]
000000000077bb00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000077bb04	ldr	x0, [sp, #0xa0]
000000000077bb08	cbz	x0, 0x77bb14
000000000077bb0c	str	x0, [sp, #0xa8]
000000000077bb10	bl	0x889280 ; symbol stub for: __ZdlPv
000000000077bb14	ucvtf	d0, d10
000000000077bb18	fmadd	d8, d0, d9, d8
000000000077bb1c	adrp	x8, 605 ; 0x9d8000
000000000077bb20	add	x8, x8, #0x580
000000000077bb24	add	x8, x8, #0x10
000000000077bb28	str	x8, [sp, #0xe8]
; ... (truncated 338 instructions)
```

### `Avoid::generateStaticOrthogonalVisGraph(Avoid::Router*)`

- **符号原名**：`__ZN5Avoid32generateStaticOrthogonalVisGraphEPNS_6RouterE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：570 行

```asm
00000000007709cc	sub	sp, sp, #0x130
00000000007709d0	stp	d11, d10, [sp, #0xb0]
00000000007709d4	stp	d9, d8, [sp, #0xc0]
00000000007709d8	stp	x28, x27, [sp, #0xd0]
00000000007709dc	stp	x26, x25, [sp, #0xe0]
00000000007709e0	stp	x24, x23, [sp, #0xf0]
00000000007709e4	stp	x22, x21, [sp, #0x100]
00000000007709e8	stp	x20, x19, [sp, #0x110]
00000000007709ec	stp	x29, x30, [sp, #0x120]
00000000007709f0	add	x29, sp, #0x120
00000000007709f4	mov	x19, x0
00000000007709f8	ldr	x27, [x0, #0x18]
00000000007709fc	add	x0, x0, #0xc8
0000000000770a00	str	x0, [sp]
0000000000770a04	bl	__ZNK5Avoid11VertInfList9connsSizeEv
0000000000770a08	lsl	x8, x27, #1
0000000000770a0c	add	x9, x8, w0, uxtw
0000000000770a10	lsl	x8, x9, #3
0000000000770a14	mov	x22, x9
0000000000770a18	lsr	x9, x9, #61
0000000000770a1c	cmp	x9, #0x0
0000000000770a20	csinv	x0, x8, xzr, eq
0000000000770a24	bl	0x88928c ; symbol stub for: __Znam
0000000000770a28	str	x0, [sp, #0x10]
0000000000770a2c	mov	w20, #0x0
0000000000770a30	cbz	x27, 0x770b18
0000000000770a34	ldr	x21, [x19, #0x10]
0000000000770a38	mov	w28, #0x1
0000000000770a3c	fmov	d9, #0.50000000
0000000000770a40	adrp	x24, 616 ; 0x9d8000
0000000000770a44	add	x24, x24, #0xae0
0000000000770a48	ldr	x23, [sp, #0x10]
0000000000770a4c	ldr	x26, [x21, #0x10]
0000000000770a50	cbz	x26, 0x770a78
0000000000770a54	mov	x0, x26
0000000000770a58	adrp	x1, 616 ; 0x9d8000
0000000000770a5c	add	x1, x1, #0xa10
0000000000770a60	mov	x2, x24
0000000000770a64	mov	x3, #0x0
0000000000770a68	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000770a6c	cbz	x0, 0x770a78
0000000000770a70	bl	__ZNK5Avoid11JunctionRef13positionFixedEv
0000000000770a74	tbz	w0, #0x0, 0x770b0c
0000000000770a78	add	x8, sp, #0x60
0000000000770a7c	mov	x0, x26
0000000000770a80	bl	__ZNK5Avoid8Obstacle10routingBoxEv
0000000000770a84	ldr	d0, [sp, #0x60]
0000000000770a88	ldr	d1, [sp, #0x78]
0000000000770a8c	fsub	d1, d1, d0
0000000000770a90	fmul	d1, d1, d9
0000000000770a94	fadd	d8, d0, d1
0000000000770a98	mov	w0, #0x60
0000000000770a9c	bl	0x889298 ; symbol stub for: __Znwm
0000000000770aa0	mov	x25, x0
0000000000770aa4	mov	x1, x26
0000000000770aa8	fmov	d0, d8
0000000000770aac	bl	__ZN5Avoid4NodeC1EPNS_8ObstacleEd
0000000000770ab0	mov	w0, #0x18
0000000000770ab4	bl	0x889298 ; symbol stub for: __Znwm
0000000000770ab8	mov	x26, x0
0000000000770abc	ldr	d0, [sp, #0x68]
0000000000770ac0	mov	w1, #0x1
0000000000770ac4	mov	x2, x25
0000000000770ac8	bl	__ZN5Avoid5EventC1ENS_9EventTypeEPNS_4NodeEd
0000000000770acc	str	x26, [x23, w20, uxtw #3]
0000000000770ad0	mov	w0, #0x18
0000000000770ad4	bl	0x889298 ; symbol stub for: __Znwm
0000000000770ad8	mov	x26, x0
0000000000770adc	ldr	d0, [sp, #0x80]
0000000000770ae0	mov	w1, #0x5
0000000000770ae4	mov	x2, x25
0000000000770ae8	bl	__ZN5Avoid5EventC1ENS_9EventTypeEPNS_4NodeEd
0000000000770aec	add	w8, w20, #0x1
0000000000770af0	add	w20, w20, #0x2
0000000000770af4	str	x26, [x23, w8, uxtw #3]
0000000000770af8	ldr	x21, [x21, #0x8]
0000000000770afc	cmp	x27, w28, uxtw
0000000000770b00	add	w28, w28, #0x1
0000000000770b04	b.hi	0x770a4c
0000000000770b08	b	0x770b18
0000000000770b0c	ldr	x21, [x21, #0x8]
0000000000770b10	sub	x22, x22, #0x2
0000000000770b14	b	0x770afc
0000000000770b18	ldr	x0, [sp]
0000000000770b1c	bl	__ZN5Avoid11VertInfList10connsBeginEv
0000000000770b20	cbz	x0, 0x770b98
0000000000770b24	mov	x23, x0
0000000000770b28	mov	x21, x22
0000000000770b2c	ldr	x22, [sp, #0x10]
0000000000770b30	ldr	x0, [sp]
0000000000770b34	bl	__ZN5Avoid11VertInfList11shapesBeginEv
0000000000770b38	cmp	x23, x0
0000000000770b3c	b.eq	0x770ba0
0000000000770b40	ldr	w8, [x23, #0xc8]
0000000000770b44	cbz	w8, 0x770b88
0000000000770b48	mov	w0, #0x60
0000000000770b4c	bl	0x889298 ; symbol stub for: __Znwm
0000000000770b50	mov	x24, x0
0000000000770b54	ldr	d0, [x23, #0x10]
0000000000770b58	mov	x1, x23
0000000000770b5c	bl	__ZN5Avoid4NodeC1EPNS_7VertInfEd
0000000000770b60	mov	w0, #0x18
0000000000770b64	bl	0x889298 ; symbol stub for: __Znwm
0000000000770b68	mov	x25, x0
0000000000770b6c	ldr	d0, [x23, #0x18]
0000000000770b70	mov	w1, #0x3
0000000000770b74	mov	x2, x24
0000000000770b78	bl	__ZN5Avoid5EventC1ENS_9EventTypeEPNS_4NodeEd
0000000000770b7c	str	x25, [x22, w20, uxtw #3]
0000000000770b80	add	w20, w20, #0x1
0000000000770b84	b	0x770b8c
0000000000770b88	sub	x21, x21, #0x1
0000000000770b8c	ldr	x23, [x23, #0x30]
0000000000770b90	cbnz	x23, 0x770b30
0000000000770b94	b	0x770ba0
0000000000770b98	mov	x21, x22
0000000000770b9c	ldr	x22, [sp, #0x10]
0000000000770ba0	adrp	x3, -3 ; 0x76d000
0000000000770ba4	add	x3, x3, #0xd84
0000000000770ba8	mov	x0, x22
0000000000770bac	mov	x1, x21
0000000000770bb0	mov	w2, #0x8
0000000000770bb4	bl	0x8898b0 ; symbol stub for: _qsort
0000000000770bb8	mov	x0, x22
0000000000770bbc	mov	x1, x21
0000000000770bc0	mov	w2, #0xc
0000000000770bc4	bl	__ZN5Avoid54fixConnectionPointVisibilityOnOutsideOfVisibilityGraphEPPNS_5EventEmj
0000000000770bc8	add	x8, sp, #0x48
0000000000770bcc	stp	x8, x8, [sp, #0x48]
0000000000770bd0	str	xzr, [sp, #0x58]
0000000000770bd4	add	x8, sp, #0x30
0000000000770bd8	add	x8, x8, #0x8
0000000000770bdc	stp	xzr, xzr, [sp, #0x38]
0000000000770be0	str	x8, [sp, #0x30]
0000000000770be4	cbz	x21, 0x770bf4
0000000000770be8	ldr	x8, [x22]
0000000000770bec	ldr	d8, [x8, #0x10]
0000000000770bf0	b	0x770bf8
0000000000770bf4	movi	d8, #0000000000000000
0000000000770bf8	mov	x23, #0x0
0000000000770bfc	mov	w20, #0x0
0000000000770c00	str	x21, [sp, #0x8]
0000000000770c04	mov	x0, x19
0000000000770c08	mov	w1, #0x1
0000000000770c0c	mov	x2, x23
0000000000770c10	mov	x3, x21
0000000000770c14	bl	__ZN5Avoid6Router24performContinuationCheckEjmm
0000000000770c18	cmp	x21, x23
0000000000770c1c	b.eq	0x770c30
0000000000770c20	ldr	x3, [x22, x23, lsl #3]
0000000000770c24	ldr	d0, [x3, #0x10]
0000000000770c28	fcmp	d0, d8
0000000000770c2c	b.eq	0x770c94
0000000000770c30	add	x21, x22, w20, uxtw #3
0000000000770c34	sub	w25, w23, w20
0000000000770c38	mov	w24, #0x2
0000000000770c3c	mov	x26, x25
0000000000770c40	mov	x28, x21
0000000000770c44	cmp	w20, w23
0000000000770c48	b.hs	0x770c70
0000000000770c4c	ldr	x3, [x28]
0000000000770c50	add	x1, sp, #0x30
0000000000770c54	add	x2, sp, #0x48
0000000000770c58	mov	x0, x19
0000000000770c5c	mov	x4, x24
0000000000770c60	bl	__ZN5AvoidL16processEventVertEPNS_6RouterERNSt3__13setIPNS_4NodeENS_10CmpNodePosENS2_9allocatorIS5_EEEERNS_18SegmentListWrapperEPNS_5EventEj
0000000000770c64	add	x28, x28, #0x8
0000000000770c68	subs	w26, w26, #0x1
0000000000770c6c	b.ne	0x770c4c
0000000000770c70	add	w24, w24, #0x1
0000000000770c74	cmp	w24, #0x4
0000000000770c78	b.ne	0x770c3c
0000000000770c7c	ldr	x21, [sp, #0x8]
0000000000770c80	cmp	x21, x23
0000000000770c84	b.eq	0x770cb4
0000000000770c88	ldr	x3, [x22, x23, lsl #3]
0000000000770c8c	ldr	d8, [x3, #0x10]
0000000000770c90	mov	x20, x23
0000000000770c94	add	x1, sp, #0x30
0000000000770c98	add	x2, sp, #0x48
0000000000770c9c	mov	x0, x19
0000000000770ca0	mov	w4, #0x1
0000000000770ca4	bl	__ZN5AvoidL16processEventVertEPNS_6RouterERNSt3__13setIPNS_4NodeENS_10CmpNodePosENS2_9allocatorIS5_EEEERNS_18SegmentListWrapperEPNS_5EventEj
0000000000770ca8	add	w23, w23, #0x1
0000000000770cac	cmp	x21, x23
0000000000770cb0	b.hs	0x770c04
0000000000770cb4	cbz	x21, 0x770cd4
0000000000770cb8	mov	x20, #0x0
0000000000770cbc	ldr	x0, [x22, x20, lsl #3]
0000000000770cc0	cbz	x0, 0x770cc8
0000000000770cc4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000770cc8	add	w20, w20, #0x1
0000000000770ccc	cmp	x21, x20
0000000000770cd0	b.hi	0x770cbc
0000000000770cd4	ldp	x0, x2, [sp, #0x50]
0000000000770cd8	add	x1, sp, #0x48
0000000000770cdc	add	x3, sp, #0x60
0000000000770ce0	bl	__ZNSt3__14listIN5Avoid11LineSegmentENS_9allocatorIS2_EEE6__sortINS_6__lessIvvEEEENS_15__list_iteratorIS2_PvEESB_SB_mRT_
0000000000770ce4	add	x8, sp, #0x18
0000000000770ce8	stp	x8, x8, [sp, #0x18]
0000000000770cec	str	xzr, [sp, #0x28]
0000000000770cf0	mov	w20, #0x0
0000000000770cf4	cbz	x27, 0x770dc8
0000000000770cf8	ldr	x21, [x19, #0x10]
0000000000770cfc	mov	w28, #0x1
0000000000770d00	fmov	d8, #0.50000000
0000000000770d04	adrp	x23, 616 ; 0x9d8000
0000000000770d08	add	x23, x23, #0xa10
0000000000770d0c	adrp	x24, 616 ; 0x9d8000
0000000000770d10	add	x24, x24, #0xae0
0000000000770d14	ldr	x26, [x21, #0x10]
0000000000770d18	cbz	x26, 0x770d3c
0000000000770d1c	mov	x0, x26
0000000000770d20	mov	x1, x23
0000000000770d24	mov	x2, x24
0000000000770d28	mov	x3, #0x0
0000000000770d2c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000770d30	cbz	x0, 0x770d3c
0000000000770d34	bl	__ZNK5Avoid11JunctionRef13positionFixedEv
0000000000770d38	tbz	w0, #0x0, 0x770db8
0000000000770d3c	add	x8, sp, #0x60
0000000000770d40	mov	x0, x26
0000000000770d44	bl	__ZNK5Avoid8Obstacle10routingBoxEv
0000000000770d48	ldr	d9, [sp, #0x68]
0000000000770d4c	ldr	d10, [sp, #0x80]
0000000000770d50	mov	w0, #0x60
0000000000770d54	bl	0x889298 ; symbol stub for: __Znwm
0000000000770d58	mov	x25, x0
0000000000770d5c	fsub	d0, d10, d9
0000000000770d60	fmul	d0, d0, d8
0000000000770d64	fadd	d0, d9, d0
0000000000770d68	mov	x1, x26
0000000000770d6c	bl	__ZN5Avoid4NodeC1EPNS_8ObstacleEd
0000000000770d70	mov	w0, #0x18
0000000000770d74	bl	0x889298 ; symbol stub for: __Znwm
0000000000770d78	mov	x26, x0
0000000000770d7c	ldr	d0, [sp, #0x60]
0000000000770d80	mov	w1, #0x1
0000000000770d84	mov	x2, x25
0000000000770d88	bl	__ZN5Avoid5EventC1ENS_9EventTypeEPNS_4NodeEd
0000000000770d8c	str	x26, [x22, w20, uxtw #3]
0000000000770d90	mov	w0, #0x18
0000000000770d94	bl	0x889298 ; symbol stub for: __Znwm
0000000000770d98	mov	x26, x0
0000000000770d9c	ldr	d0, [sp, #0x78]
0000000000770da0	mov	w1, #0x5
0000000000770da4	mov	x2, x25
0000000000770da8	bl	__ZN5Avoid5EventC1ENS_9EventTypeEPNS_4NodeEd
0000000000770dac	add	w8, w20, #0x1
0000000000770db0	add	w20, w20, #0x2
; ... (truncated 320 instructions)
```

### `Avoid::HyperedgeImprover::execute(bool)`

- **符号原名**：`__ZN5Avoid17HyperedgeImprover7executeEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：564 行

```asm
000000000076b958	sub	sp, sp, #0xc0
000000000076b95c	stp	x28, x27, [sp, #0x60]
000000000076b960	stp	x26, x25, [sp, #0x70]
000000000076b964	stp	x24, x23, [sp, #0x80]
000000000076b968	stp	x22, x21, [sp, #0x90]
000000000076b96c	stp	x20, x19, [sp, #0xa0]
000000000076b970	stp	x29, x30, [sp, #0xb0]
000000000076b974	add	x29, sp, #0xb0
000000000076b978	strb	w1, [x0, #0xe4]
000000000076b97c	ldr	x8, [x0]
000000000076b980	add	x9, x8, #0x20
000000000076b984	ldr	x21, [x8, #0x28]
000000000076b988	cmp	x21, x9
000000000076b98c	str	x0, [sp, #0x28]
000000000076b990	b.eq	0x76bcd0
000000000076b994	add	x9, x0, #0x8
000000000076b998	add	x8, x0, #0x10
000000000076b99c	stp	x9, x8, [sp, #0x18]
000000000076b9a0	ldr	x22, [x21, #0x10]
000000000076b9a4	str	xzr, [sp, #0x58]
000000000076b9a8	str	xzr, [sp, #0x48]
000000000076b9ac	ldr	x0, [x22, #0x108]
000000000076b9b0	cbz	x0, 0x76b9bc
000000000076b9b4	bl	__ZNK5Avoid7ConnEnd8junctionEv
000000000076b9b8	str	x0, [sp, #0x58]
000000000076b9bc	ldr	x8, [x22, #0x110]
000000000076b9c0	cbz	x8, 0x76b9dc
000000000076b9c4	mov	x0, x8
000000000076b9c8	bl	__ZNK5Avoid7ConnEnd8junctionEv
000000000076b9cc	mov	x8, x0
000000000076b9d0	str	x0, [sp, #0x48]
000000000076b9d4	ldr	x0, [sp, #0x58]
000000000076b9d8	b	0x76b9e0
000000000076b9dc	ldr	x8, [sp, #0x48]
000000000076b9e0	orr	x9, x0, x8
000000000076b9e4	cbz	x9, 0x76bcb8
000000000076b9e8	ldr	x14, [sp, #0x20]
000000000076b9ec	ldr	x10, [x14]
000000000076b9f0	cbz	x10, 0x76ba2c
000000000076b9f4	mov	x9, x14
000000000076b9f8	mov	x11, x10
000000000076b9fc	ldr	x12, [x11, #0x20]
000000000076ba00	add	x13, x11, #0x8
000000000076ba04	cmp	x12, x0
000000000076ba08	csel	x12, x13, x11, lo
000000000076ba0c	csel	x9, x9, x11, lo
000000000076ba10	ldr	x11, [x12]
000000000076ba14	cbnz	x11, 0x76b9fc
000000000076ba18	cmp	x9, x14
000000000076ba1c	b.eq	0x76ba2c
000000000076ba20	ldr	x11, [x9, #0x20]
000000000076ba24	cmp	x0, x11
000000000076ba28	b.hs	0x76ba30
000000000076ba2c	mov	x9, x14
000000000076ba30	cbz	x10, 0x76ba68
000000000076ba34	mov	x24, x14
000000000076ba38	ldr	x11, [x10, #0x20]
000000000076ba3c	add	x12, x10, #0x8
000000000076ba40	cmp	x11, x8
000000000076ba44	csel	x11, x12, x10, lo
000000000076ba48	csel	x24, x24, x10, lo
000000000076ba4c	ldr	x10, [x11]
000000000076ba50	cbnz	x10, 0x76ba38
000000000076ba54	cmp	x24, x14
000000000076ba58	b.eq	0x76ba68
000000000076ba5c	ldr	x10, [x24, #0x20]
000000000076ba60	cmp	x8, x10
000000000076ba64	b.hs	0x76ba6c
000000000076ba68	mov	x24, x14
000000000076ba6c	cbz	x0, 0x76baa4
000000000076ba70	cmp	x9, x14
000000000076ba74	b.eq	0x76bab8
000000000076ba78	add	x8, sp, #0x58
000000000076ba7c	str	x8, [sp, #0x30]
000000000076ba80	add	x1, sp, #0x58
000000000076ba84	add	x3, sp, #0x30
000000000076ba88	add	x4, sp, #0x50
000000000076ba8c	ldr	x0, [sp, #0x18]
000000000076ba90	adrp	x2, 569 ; 0x9a4000
000000000076ba94	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000076ba98	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid11JunctionRefEPNS2_17HyperedgeTreeNodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
000000000076ba9c	ldr	x23, [x0, #0x28]
000000000076baa0	b	0x76bb1c
000000000076baa4	mov	w0, #0x50
000000000076baa8	bl	0x889298 ; symbol stub for: __Znwm
000000000076baac	mov	x23, x0
000000000076bab0	bl	__ZN5Avoid17HyperedgeTreeNodeC1Ev
000000000076bab4	b	0x76bb1c
000000000076bab8	mov	w0, #0x50
000000000076babc	bl	0x889298 ; symbol stub for: __Znwm
000000000076bac0	mov	x23, x0
000000000076bac4	bl	__ZN5Avoid17HyperedgeTreeNodeC1Ev
000000000076bac8	ldr	x0, [sp, #0x58]
000000000076bacc	ldr	x8, [x0]
000000000076bad0	ldr	x9, [x8, #0x10]
000000000076bad4	add	x8, sp, #0x30
000000000076bad8	blr	x9
000000000076badc	ldr	q0, [sp, #0x30]
000000000076bae0	str	q0, [x23, #0x20]
000000000076bae4	ldur	x8, [sp, #0x3e]
000000000076bae8	stur	x8, [x23, #0x2e]
000000000076baec	ldr	x8, [sp, #0x58]
000000000076baf0	str	x8, [x23, #0x18]
000000000076baf4	add	x8, sp, #0x58
000000000076baf8	str	x8, [sp, #0x30]
000000000076bafc	add	x1, sp, #0x58
000000000076bb00	add	x3, sp, #0x30
000000000076bb04	add	x4, sp, #0x50
000000000076bb08	ldr	x0, [sp, #0x18]
000000000076bb0c	adrp	x2, 569 ; 0x9a4000
000000000076bb10	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000076bb14	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid11JunctionRefEPNS2_17HyperedgeTreeNodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
000000000076bb18	str	x23, [x0, #0x28]
000000000076bb1c	ldr	x9, [sp, #0x20]
000000000076bb20	ldr	x8, [sp, #0x48]
000000000076bb24	cbz	x8, 0x76bb5c
000000000076bb28	cmp	x24, x9
000000000076bb2c	b.eq	0x76bb70
000000000076bb30	add	x8, sp, #0x48
000000000076bb34	str	x8, [sp, #0x30]
000000000076bb38	add	x1, sp, #0x48
000000000076bb3c	add	x3, sp, #0x30
000000000076bb40	add	x4, sp, #0x50
000000000076bb44	ldr	x0, [sp, #0x18]
000000000076bb48	adrp	x2, 569 ; 0x9a4000
000000000076bb4c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000076bb50	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid11JunctionRefEPNS2_17HyperedgeTreeNodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
000000000076bb54	ldr	x24, [x0, #0x28]
000000000076bb58	b	0x76bbd4
000000000076bb5c	mov	w0, #0x50
000000000076bb60	bl	0x889298 ; symbol stub for: __Znwm
000000000076bb64	mov	x24, x0
000000000076bb68	bl	__ZN5Avoid17HyperedgeTreeNodeC1Ev
000000000076bb6c	b	0x76bbd4
000000000076bb70	mov	w0, #0x50
000000000076bb74	bl	0x889298 ; symbol stub for: __Znwm
000000000076bb78	mov	x24, x0
000000000076bb7c	bl	__ZN5Avoid17HyperedgeTreeNodeC1Ev
000000000076bb80	ldr	x0, [sp, #0x48]
000000000076bb84	ldr	x8, [x0]
000000000076bb88	ldr	x9, [x8, #0x10]
000000000076bb8c	add	x8, sp, #0x30
000000000076bb90	blr	x9
000000000076bb94	ldr	q0, [sp, #0x30]
000000000076bb98	str	q0, [x24, #0x20]
000000000076bb9c	ldur	x8, [sp, #0x3e]
000000000076bba0	stur	x8, [x24, #0x2e]
000000000076bba4	ldr	x8, [sp, #0x48]
000000000076bba8	str	x8, [x24, #0x18]
000000000076bbac	add	x8, sp, #0x48
000000000076bbb0	str	x8, [sp, #0x30]
000000000076bbb4	add	x1, sp, #0x48
000000000076bbb8	add	x3, sp, #0x30
000000000076bbbc	add	x4, sp, #0x50
000000000076bbc0	ldr	x0, [sp, #0x18]
000000000076bbc4	adrp	x2, 569 ; 0x9a4000
000000000076bbc8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000076bbcc	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid11JunctionRefEPNS2_17HyperedgeTreeNodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
000000000076bbd0	str	x24, [x0, #0x28]
000000000076bbd4	mov	x0, x22
000000000076bbd8	bl	__ZN5Avoid7ConnRef12displayRouteEv
000000000076bbdc	mov	x25, x0
000000000076bbe0	mov	x26, #0x0
000000000076bbe4	add	x20, x23, #0x20
000000000076bbe8	mov	w19, #0x1
000000000076bbec	ldr	x8, [x25]
000000000076bbf0	ldr	x8, [x8, #0x20]
000000000076bbf4	mov	x0, x25
000000000076bbf8	blr	x8
000000000076bbfc	cmp	x0, w19, uxtw
000000000076bc00	b.ls	0x76bcb8
000000000076bc04	mov	w28, w19
000000000076bc08	add	w19, w28, #0x1
000000000076bc0c	ldr	x8, [x25]
000000000076bc10	ldr	x8, [x8, #0x20]
000000000076bc14	mov	x0, x25
000000000076bc18	blr	x8
000000000076bc1c	mov	x27, x24
000000000076bc20	cmp	x0, x19
000000000076bc24	b.eq	0x76bc38
000000000076bc28	mov	w0, #0x50
000000000076bc2c	bl	0x889298 ; symbol stub for: __Znwm
000000000076bc30	mov	x27, x0
000000000076bc34	bl	__ZN5Avoid17HyperedgeTreeNodeC1Ev
000000000076bc38	ldr	x8, [x25]
000000000076bc3c	ldr	x8, [x8, #0x30]
000000000076bc40	mov	x0, x25
000000000076bc44	mov	x1, x28
000000000076bc48	blr	x8
000000000076bc4c	ldur	x8, [x0, #0xe]
000000000076bc50	ldr	q0, [x0]
000000000076bc54	str	q0, [x27, #0x20]
000000000076bc58	stur	x8, [x27, #0x2e]
000000000076bc5c	cmp	w28, #0x1
000000000076bc60	b.ne	0x76bc94
000000000076bc64	ldr	x8, [x25]
000000000076bc68	ldr	x8, [x8, #0x30]
000000000076bc6c	mov	x0, x25
000000000076bc70	mov	x1, #0x0
000000000076bc74	blr	x8
000000000076bc78	ldur	x8, [x0, #0xe]
000000000076bc7c	ldr	q0, [x0]
000000000076bc80	str	q0, [x20]
000000000076bc84	stur	x8, [x20, #0xe]
000000000076bc88	mov	w8, #0x1
000000000076bc8c	strb	w8, [x23, #0x48]
000000000076bc90	mov	x26, x23
000000000076bc94	mov	w0, #0x20
000000000076bc98	bl	0x889298 ; symbol stub for: __Znwm
000000000076bc9c	mov	x28, x0
000000000076bca0	mov	x1, x26
000000000076bca4	mov	x2, x27
000000000076bca8	mov	x3, x22
000000000076bcac	bl	__ZN5Avoid17HyperedgeTreeEdgeC1EPNS_17HyperedgeTreeNodeES2_PNS_7ConnRefE
000000000076bcb0	mov	x26, x27
000000000076bcb4	b	0x76bbec
000000000076bcb8	ldr	x21, [x21, #0x8]
000000000076bcbc	ldr	x0, [sp, #0x28]
000000000076bcc0	ldr	x8, [x0]
000000000076bcc4	add	x8, x8, #0x20
000000000076bcc8	cmp	x21, x8
000000000076bccc	b.ne	0x76b9a0
000000000076bcd0	mov	x24, x0
000000000076bcd4	ldr	x19, [x24, #0x8]!
000000000076bcd8	add	x25, x24, #0x8
000000000076bcdc	cmp	x19, x25
000000000076bce0	b.eq	0x76bd38
000000000076bce4	ldr	x8, [sp, #0x28]
000000000076bce8	add	x21, x8, #0x20
000000000076bcec	ldr	x8, [x19, #0x28]
000000000076bcf0	add	x1, x8, #0x18
000000000076bcf4	mov	x0, x21
000000000076bcf8	mov	x2, x1
000000000076bcfc	bl	__ZNSt3__16__treeIPN5Avoid11JunctionRefENS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000076bd00	ldr	x9, [x19, #0x8]
000000000076bd04	cbz	x9, 0x76bd18
000000000076bd08	mov	x8, x9
000000000076bd0c	ldr	x9, [x9]
000000000076bd10	cbnz	x9, 0x76bd08
000000000076bd14	b	0x76bd2c
000000000076bd18	ldr	x8, [x19, #0x10]
000000000076bd1c	ldr	x9, [x8]
000000000076bd20	cmp	x9, x19
000000000076bd24	mov	x19, x8
000000000076bd28	b.ne	0x76bd18
000000000076bd2c	mov	x19, x8
000000000076bd30	cmp	x8, x25
000000000076bd34	b.ne	0x76bcec
000000000076bd38	add	x20, sp, #0x30
000000000076bd3c	stp	x20, x20, [sp, #0x30]
; ... (truncated 314 instructions)
```

### `Avoid::PolygonInterface::offsetPolygon(double) const`

- **符号原名**：`__ZNK5Avoid16PolygonInterface13offsetPolygonEd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：555 行

```asm
000000000077d500	sub	sp, sp, #0x100
000000000077d504	stp	d15, d14, [sp, #0x60]
000000000077d508	stp	d13, d12, [sp, #0x70]
000000000077d50c	stp	d11, d10, [sp, #0x80]
000000000077d510	stp	d9, d8, [sp, #0x90]
000000000077d514	stp	x28, x27, [sp, #0xa0]
000000000077d518	stp	x26, x25, [sp, #0xb0]
000000000077d51c	stp	x24, x23, [sp, #0xc0]
000000000077d520	stp	x22, x21, [sp, #0xd0]
000000000077d524	stp	x20, x19, [sp, #0xe0]
000000000077d528	stp	x29, x30, [sp, #0xf0]
000000000077d52c	add	x29, sp, #0xf0
000000000077d530	fmov	d14, d0
000000000077d534	mov	x21, x0
000000000077d538	mov	x19, x8
000000000077d53c	adrp	x8, 603 ; 0x9d8000
000000000077d540	add	x8, x8, #0x590
000000000077d544	str	x8, [x19]
000000000077d548	str	wzr, [x19, #0x8]
000000000077d54c	movi.2d	v0, #0000000000000000
000000000077d550	mov	x8, x19
000000000077d554	str	q0, [x8, #0x10]!
000000000077d558	str	x8, [sp, #0x28]
000000000077d55c	stp	q0, q0, [x19, #0x20]
000000000077d560	str	q0, [x19, #0x40]
000000000077d564	str	xzr, [x19, #0x50]
000000000077d568	ldr	x8, [x0]
000000000077d56c	ldr	x8, [x8, #0x28]
000000000077d570	blr	x8
000000000077d574	str	w0, [x19, #0x8]
000000000077d578	fcmp	d14, #0.0
000000000077d57c	b.ne	0x77d6b4
000000000077d580	mov	x22, #0x0
000000000077d584	mov	x25, #-0x5555555555555556
000000000077d588	movk	x25, #0xaaa, lsl #48
000000000077d58c	mov	x26, #0x5555555555555555
000000000077d590	movk	x26, #0x555, lsl #48
000000000077d594	add	x23, x19, #0x20
000000000077d598	mov	x27, #-0x5555555555555556
000000000077d59c	movk	x27, #0xaaab
000000000077d5a0	mov	w28, #0x18
000000000077d5a4	ldr	x8, [x21]
000000000077d5a8	ldr	x8, [x8, #0x20]
000000000077d5ac	mov	x0, x21
000000000077d5b0	blr	x8
000000000077d5b4	cmp	x22, x0
000000000077d5b8	b.hs	0x77dd04
000000000077d5bc	ldr	x8, [x21]
000000000077d5c0	ldr	x8, [x8, #0x30]
000000000077d5c4	mov	x0, x21
000000000077d5c8	mov	x1, x22
000000000077d5cc	blr	x8
000000000077d5d0	mov	x24, x0
000000000077d5d4	ldp	x8, x9, [x19, #0x18]
000000000077d5d8	cmp	x8, x9
000000000077d5dc	b.eq	0x77d5f8
000000000077d5e0	ldr	q0, [x24]
000000000077d5e4	ldr	x9, [x24, #0x10]
000000000077d5e8	str	x9, [x8, #0x10]
000000000077d5ec	str	q0, [x8], #0x18
000000000077d5f0	str	x8, [x19, #0x18]
000000000077d5f4	b	0x77d6ac
000000000077d5f8	ldr	x9, [sp, #0x28]
000000000077d5fc	ldr	x9, [x9]
000000000077d600	sub	x8, x8, x9
000000000077d604	asr	x8, x8, #3
000000000077d608	mul	x20, x8, x27
000000000077d60c	add	x8, x20, #0x1
000000000077d610	cmp	x8, x25
000000000077d614	b.hi	0x77dd34
000000000077d618	lsl	x9, x20, #1
000000000077d61c	cmp	x9, x8
000000000077d620	csel	x8, x9, x8, hi
000000000077d624	cmp	x20, x26
000000000077d628	csel	x1, x8, x25, lo
000000000077d62c	cbz	x1, 0x77d63c
000000000077d630	mov	x0, x23
000000000077d634	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN5Avoid5PointEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000077d638	b	0x77d640
000000000077d63c	mov	x0, #0x0
000000000077d640	madd	x9, x20, x28, x0
000000000077d644	ldr	q0, [x24]
000000000077d648	ldr	x8, [x24, #0x10]
000000000077d64c	str	x8, [x9, #0x10]
000000000077d650	str	q0, [x9]
000000000077d654	ldp	x10, x8, [x19, #0x10]
000000000077d658	mov	x11, x9
000000000077d65c	cmp	x8, x10
000000000077d660	b.eq	0x77d690
000000000077d664	ldur	q0, [x8, #-0x18]
000000000077d668	ldur	x12, [x8, #-0xa]
000000000077d66c	sub	x13, x8, #0x18
000000000077d670	stur	x12, [x11, #-0xa]
000000000077d674	stur	q0, [x11, #-0x18]
000000000077d678	sub	x11, x11, #0x18
000000000077d67c	mov	x8, x13
000000000077d680	cmp	x13, x10
000000000077d684	b.ne	0x77d664
000000000077d688	ldr	x8, [sp, #0x28]
000000000077d68c	ldr	x8, [x8]
000000000077d690	madd	x10, x1, x28, x0
000000000077d694	add	x9, x9, #0x18
000000000077d698	stp	x11, x9, [x19, #0x10]
000000000077d69c	str	x10, [x19, #0x20]
000000000077d6a0	cbz	x8, 0x77d6ac
000000000077d6a4	mov	x0, x8
000000000077d6a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000077d6ac	add	x22, x22, #0x1
000000000077d6b0	b	0x77d5a4
000000000077d6b4	ldr	x8, [x21]
000000000077d6b8	ldr	x8, [x8, #0x20]
000000000077d6bc	mov	x0, x21
000000000077d6c0	blr	x8
000000000077d6c4	mov	x22, x0
000000000077d6c8	add	x0, sp, #0x40
000000000077d6cc	mov	x1, x22
000000000077d6d0	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEEC2Em
000000000077d6d4	cbz	x22, 0x77dcf4
000000000077d6d8	mov	x24, #0x0
000000000077d6dc	neg	x25, x22
000000000077d6e0	mov	w26, #0x1
000000000077d6e4	fmov	d9, #1.00000000
000000000077d6e8	mov	w27, #0x8
000000000077d6ec	sub	x1, x26, #0x1
000000000077d6f0	ldr	x8, [x21]
000000000077d6f4	ldr	x8, [x8, #0x30]
000000000077d6f8	mov	x0, x21
000000000077d6fc	blr	x8
000000000077d700	mov	x23, x0
000000000077d704	cmp	x22, x26
000000000077d708	csel	x1, xzr, x26, eq
000000000077d70c	ldr	x8, [x21]
000000000077d710	ldr	x8, [x8, #0x30]
000000000077d714	mov	x0, x21
000000000077d718	blr	x8
000000000077d71c	ldp	d2, d3, [x0]
000000000077d720	ldp	d5, d4, [x23]
000000000077d724	movi	d0, #0000000000000000
000000000077d728	fcmp	d2, d5
000000000077d72c	fccmp	d3, d4, #0x0, eq
000000000077d730	movi	d1, #0000000000000000
000000000077d734	b.eq	0x77d75c
000000000077d738	fsub	d0, d2, d5
000000000077d73c	fsub	d1, d3, d4
000000000077d740	fmul	d2, d1, d1
000000000077d744	fmadd	d2, d0, d0, d2
000000000077d748	fsqrt	d2, d2
000000000077d74c	fdiv	d2, d9, d2
000000000077d750	fmul	d1, d1, d2
000000000077d754	fneg	d0, d0
000000000077d758	fmul	d0, d2, d0
000000000077d75c	ldr	x8, [sp, #0x40]
000000000077d760	add	x8, x8, x24
000000000077d764	stp	d1, d0, [x8]
000000000077d768	str	wzr, [x8, #0x10]
000000000077d76c	strh	w27, [x8, #0x14]
000000000077d770	add	x26, x26, #0x1
000000000077d774	add	x24, x24, #0x18
000000000077d778	add	x8, x25, x26
000000000077d77c	cmp	x8, #0x1
000000000077d780	b.ne	0x77d6ec
000000000077d784	cbz	x22, 0x77dcf4
000000000077d788	mov	x8, #0x0
000000000077d78c	mov	x20, #-0x5555555555555556
000000000077d790	movk	x20, #0xaaa, lsl #48
000000000077d794	sub	x23, x22, #0x1
000000000077d798	add	x9, x19, #0x20
000000000077d79c	str	x9, [sp, #0x8]
000000000077d7a0	mov	w28, #0x18
000000000077d7a4	mov	x27, #-0x5555555555555556
000000000077d7a8	movk	x27, #0xaaab
000000000077d7ac	str	d14, [sp, #0x20]
000000000077d7b0	mov	x24, x23
000000000077d7b4	mov	x23, x8
000000000077d7b8	ldr	x8, [sp, #0x40]
000000000077d7bc	madd	x9, x23, x28, x8
000000000077d7c0	madd	x8, x24, x28, x8
000000000077d7c4	ldp	d1, d10, [x9]
000000000077d7c8	ldp	d2, d11, [x8]
000000000077d7cc	fneg	d0, d1
000000000077d7d0	fmul	d0, d11, d0
000000000077d7d4	fmadd	d0, d2, d10, d0
000000000077d7d8	fmul	d0, d0, d14
000000000077d7dc	fcmp	d0, #0.0
000000000077d7e0	b.ge	0x77d8e8
000000000077d7e4	ldr	x8, [x21]
000000000077d7e8	ldr	x8, [x8, #0x30]
000000000077d7ec	mov	x0, x21
000000000077d7f0	mov	x1, x23
000000000077d7f4	blr	x8
000000000077d7f8	ldr	d14, [x0]
000000000077d7fc	ldr	x8, [sp, #0x40]
000000000077d800	mul	x9, x24, x28
000000000077d804	ldr	d15, [x8, x9]
000000000077d808	ldr	x8, [x21]
000000000077d80c	ldr	x8, [x8, #0x30]
000000000077d810	mov	x0, x21
000000000077d814	mov	x1, x23
000000000077d818	blr	x8
000000000077d81c	ldr	d9, [x0, #0x8]
000000000077d820	ldr	x8, [sp, #0x40]
000000000077d824	madd	x8, x24, x28, x8
000000000077d828	ldr	d8, [x8, #0x8]
000000000077d82c	ldr	x8, [x21]
000000000077d830	ldr	x8, [x8, #0x30]
000000000077d834	mov	x0, x21
000000000077d838	mov	x1, x23
000000000077d83c	blr	x8
000000000077d840	ldr	q0, [x0]
000000000077d844	str	q0, [sp, #0x30]
000000000077d848	ldrh	w24, [x0, #0x16]
000000000077d84c	ldr	x8, [x21]
000000000077d850	ldr	x8, [x8, #0x30]
000000000077d854	mov	x0, x21
000000000077d858	mov	x1, x23
000000000077d85c	blr	x8
000000000077d860	ldr	d10, [x0]
000000000077d864	ldr	x8, [sp, #0x40]
000000000077d868	mul	x9, x23, x28
000000000077d86c	ldr	d11, [x8, x9]
000000000077d870	ldr	x8, [x21]
000000000077d874	ldr	x8, [x8, #0x30]
000000000077d878	mov	x0, x21
000000000077d87c	mov	x1, x23
000000000077d880	blr	x8
000000000077d884	ldr	d12, [x0, #0x8]
000000000077d888	ldr	x8, [sp, #0x40]
000000000077d88c	madd	x8, x23, x28, x8
000000000077d890	ldr	d13, [x8, #0x8]
000000000077d894	ldr	x8, [x21]
000000000077d898	ldr	x8, [x8, #0x28]
000000000077d89c	mov	x0, x21
000000000077d8a0	blr	x8
000000000077d8a4	mov	x25, x0
000000000077d8a8	ldr	d0, [sp, #0x20]
000000000077d8ac	fmadd	d14, d15, d0, d14
000000000077d8b0	fmadd	d8, d8, d0, d9
000000000077d8b4	ldp	x9, x8, [x19, #0x10]
000000000077d8b8	sub	x9, x8, x9
000000000077d8bc	asr	x9, x9, #3
000000000077d8c0	mul	x26, x9, x27
000000000077d8c4	ldr	x9, [x19, #0x20]
000000000077d8c8	cmp	x8, x9
000000000077d8cc	b.eq	0x77d9f4
000000000077d8d0	stp	d14, d8, [x8]
000000000077d8d4	str	w25, [x8, #0x10]
000000000077d8d8	strh	w26, [x8, #0x14]
000000000077d8dc	add	x8, x8, #0x18
000000000077d8e0	str	x8, [x19, #0x18]
000000000077d8e4	b	0x77dae8
; ... (truncated 305 instructions)
```

### `Avoid::HyperedgeImprover::moveJunctionAlongCommonEdge(Avoid::HyperedgeTreeNode*, bool&)`

- **符号原名**：`__ZN5Avoid17HyperedgeImprover27moveJunctionAlongCommonEdgeEPNS_17HyperedgeTreeNodeERb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：542 行

```asm
000000000076a9c8	sub	sp, sp, #0x150
000000000076a9cc	stp	x28, x27, [sp, #0xf0]
000000000076a9d0	stp	x26, x25, [sp, #0x100]
000000000076a9d4	stp	x24, x23, [sp, #0x110]
000000000076a9d8	stp	x22, x21, [sp, #0x120]
000000000076a9dc	stp	x20, x19, [sp, #0x130]
000000000076a9e0	stp	x29, x30, [sp, #0x140]
000000000076a9e4	add	x29, sp, #0x140
000000000076a9e8	stp	xzr, xzr, [x29, #-0x70]
000000000076a9ec	stur	xzr, [x29, #-0x60]
000000000076a9f0	stp	xzr, xzr, [x29, #-0x88]
000000000076a9f4	stur	xzr, [x29, #-0x78]
000000000076a9f8	ldr	x21, [x1, #0x8]
000000000076a9fc	cmp	x21, x1
000000000076aa00	b.eq	0x76ae64
000000000076aa04	mov	x19, x1
000000000076aa08	sub	x8, x29, #0x70
000000000076aa0c	add	x8, x8, #0x10
000000000076aa10	stp	x2, x8, [sp, #0x8]
000000000076aa14	sub	x8, x29, #0x88
000000000076aa18	add	x23, x8, #0x10
000000000076aa1c	add	x24, x1, #0x20
000000000076aa20	mov	x20, #0x1fffffffffffffff
000000000076aa24	str	x0, [sp, #0x18]
000000000076aa28	ldr	x26, [x21, #0x10]
000000000076aa2c	mov	x0, x26
000000000076aa30	mov	x1, x19
000000000076aa34	bl	__ZNK5Avoid17HyperedgeTreeEdge10followFromEPNS_17HyperedgeTreeNodeE
000000000076aa38	mov	x25, x0
000000000076aa3c	ldur	x8, [x29, #-0x70]
000000000076aa40	stur	x8, [x29, #-0x68]
000000000076aa44	ldur	x9, [x29, #-0x88]
000000000076aa48	stur	x9, [x29, #-0x80]
000000000076aa4c	ldr	x9, [x0, #0x18]
000000000076aa50	cbnz	x9, 0x76ae58
000000000076aa54	ldrb	w9, [x26, #0x18]
000000000076aa58	cbnz	w9, 0x76ae58
000000000076aa5c	ldur	x9, [x29, #-0x60]
000000000076aa60	cmp	x8, x9
000000000076aa64	b.eq	0x76aa74
000000000076aa68	str	x26, [x8], #0x8
000000000076aa6c	stur	x8, [x29, #-0x68]
000000000076aa70	b	0x76aac4
000000000076aa74	ldr	x0, [sp, #0x10]
000000000076aa78	mov	w1, #0x1
000000000076aa7c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid17HyperedgeTreeEdgeEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000076aa80	mov	x9, x0
000000000076aa84	str	x26, [x9], #0x8
000000000076aa88	ldp	x11, x8, [x29, #-0x70]
000000000076aa8c	mov	x10, x0
000000000076aa90	cmp	x8, x11
000000000076aa94	b.eq	0x76aaac
000000000076aa98	ldr	x12, [x8, #-0x8]!
000000000076aa9c	str	x12, [x10, #-0x8]!
000000000076aaa0	cmp	x8, x11
000000000076aaa4	b.ne	0x76aa98
000000000076aaa8	ldur	x8, [x29, #-0x70]
000000000076aaac	add	x11, x0, x1, lsl #3
000000000076aab0	stp	x10, x9, [x29, #-0x70]
000000000076aab4	stur	x11, [x29, #-0x60]
000000000076aab8	cbz	x8, 0x76aac4
000000000076aabc	mov	x0, x8
000000000076aac0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000076aac4	ldr	x22, [x19, #0x8]
000000000076aac8	cmp	x22, x19
000000000076aacc	b.eq	0x76adfc
000000000076aad0	add	x25, x25, #0x20
000000000076aad4	cmp	x21, x22
000000000076aad8	b.eq	0x76acd8
000000000076aadc	ldr	x26, [x22, #0x10]
000000000076aae0	ldrb	w8, [x26, #0x18]
000000000076aae4	cbz	w8, 0x76ab00
000000000076aae8	ldp	x8, x9, [x29, #-0x80]
000000000076aaec	cmp	x8, x9
000000000076aaf0	b.eq	0x76ab78
000000000076aaf4	str	x26, [x8], #0x8
000000000076aaf8	stur	x8, [x29, #-0x80]
000000000076aafc	b	0x76acd8
000000000076ab00	mov	x0, x26
000000000076ab04	mov	x1, x19
000000000076ab08	bl	__ZNK5Avoid17HyperedgeTreeEdge10followFromEPNS_17HyperedgeTreeNodeE
000000000076ab0c	mov	x28, x0
000000000076ab10	add	x27, x0, #0x20
000000000076ab14	mov	x0, x27
000000000076ab18	mov	x1, x25
000000000076ab1c	bl	__ZNK5Avoid5PointeqERKS0_
000000000076ab20	cbz	w0, 0x76abb8
000000000076ab24	ldr	x8, [x28, #0x18]
000000000076ab28	cbz	x8, 0x76acc4
000000000076ab2c	ldp	x8, x9, [x29, #-0x80]
000000000076ab30	cmp	x8, x9
000000000076ab34	b.ne	0x76aaf4
000000000076ab38	ldur	x9, [x29, #-0x88]
000000000076ab3c	sub	x8, x8, x9
000000000076ab40	asr	x27, x8, #3
000000000076ab44	add	x9, x27, #0x1
000000000076ab48	lsr	x10, x9, #61
000000000076ab4c	cbnz	x10, 0x76b194
000000000076ab50	asr	x10, x8, #2
000000000076ab54	cmp	x10, x9
000000000076ab58	csel	x9, x10, x9, hi
000000000076ab5c	mov	x10, #0x7ffffffffffffff8
000000000076ab60	cmp	x8, x10
000000000076ab64	csel	x1, x9, x20, lo
000000000076ab68	cbz	x1, 0x76ad28
000000000076ab6c	mov	x0, x23
000000000076ab70	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid17HyperedgeTreeEdgeEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000076ab74	b	0x76ad2c
000000000076ab78	ldur	x9, [x29, #-0x88]
000000000076ab7c	sub	x8, x8, x9
000000000076ab80	asr	x27, x8, #3
000000000076ab84	add	x9, x27, #0x1
000000000076ab88	lsr	x10, x9, #61
000000000076ab8c	cbnz	x10, 0x76b188
000000000076ab90	asr	x10, x8, #2
000000000076ab94	cmp	x10, x9
000000000076ab98	csel	x9, x10, x9, hi
000000000076ab9c	mov	x10, #0x7ffffffffffffff8
000000000076aba0	cmp	x8, x10
000000000076aba4	csel	x1, x9, x20, lo
000000000076aba8	cbz	x1, 0x76ac78
000000000076abac	mov	x0, x23
000000000076abb0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid17HyperedgeTreeEdgeEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000076abb4	b	0x76ac7c
000000000076abb8	movi	d0, #0000000000000000
000000000076abbc	mov	x0, x24
000000000076abc0	mov	x1, x27
000000000076abc4	mov	x2, x25
000000000076abc8	bl	__ZN5Avoid11pointOnLineERKNS_5PointES2_S2_d
000000000076abcc	cbz	w0, 0x76ac2c
000000000076abd0	mov	x0, x26
000000000076abd4	mov	x1, x19
000000000076abd8	mov	x2, x25
000000000076abdc	bl	__ZN5Avoid17HyperedgeTreeEdge20splitFromNodeAtPointEPNS_17HyperedgeTreeNodeERKNS_5PointE
000000000076abe0	ldp	x8, x9, [x29, #-0x68]
000000000076abe4	cmp	x8, x9
000000000076abe8	b.ne	0x76acd0
000000000076abec	ldur	x9, [x29, #-0x70]
000000000076abf0	sub	x8, x8, x9
000000000076abf4	asr	x27, x8, #3
000000000076abf8	add	x9, x27, #0x1
000000000076abfc	lsr	x10, x9, #61
000000000076ac00	cbnz	x10, 0x76b19c
000000000076ac04	asr	x10, x8, #2
000000000076ac08	cmp	x10, x9
000000000076ac0c	csel	x9, x10, x9, hi
000000000076ac10	mov	x10, #0x7ffffffffffffff8
000000000076ac14	cmp	x8, x10
000000000076ac18	csel	x1, x9, x20, lo
000000000076ac1c	cbz	x1, 0x76ad88
000000000076ac20	ldr	x0, [sp, #0x10]
000000000076ac24	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid17HyperedgeTreeEdgeEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000076ac28	b	0x76ad8c
000000000076ac2c	ldp	x8, x9, [x29, #-0x80]
000000000076ac30	cmp	x8, x9
000000000076ac34	b.ne	0x76aaf4
000000000076ac38	ldur	x9, [x29, #-0x88]
000000000076ac3c	sub	x8, x8, x9
000000000076ac40	asr	x27, x8, #3
000000000076ac44	add	x9, x27, #0x1
000000000076ac48	lsr	x10, x9, #61
000000000076ac4c	cbnz	x10, 0x76b194
000000000076ac50	asr	x10, x8, #2
000000000076ac54	cmp	x10, x9
000000000076ac58	csel	x9, x10, x9, hi
000000000076ac5c	mov	x10, #0x7ffffffffffffff8
000000000076ac60	cmp	x8, x10
000000000076ac64	csel	x1, x9, x20, lo
000000000076ac68	cbz	x1, 0x76ad58
000000000076ac6c	mov	x0, x23
000000000076ac70	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid17HyperedgeTreeEdgeEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000076ac74	b	0x76ad5c
000000000076ac78	mov	x0, #0x0
000000000076ac7c	add	x9, x0, x27, lsl #3
000000000076ac80	mov	x10, x9
000000000076ac84	str	x26, [x10], #0x8
000000000076ac88	ldp	x11, x8, [x29, #-0x88]
000000000076ac8c	cmp	x8, x11
000000000076ac90	b.eq	0x76aca8
000000000076ac94	ldr	x12, [x8, #-0x8]!
000000000076ac98	str	x12, [x9, #-0x8]!
000000000076ac9c	cmp	x8, x11
000000000076aca0	b.ne	0x76ac94
000000000076aca4	ldur	x8, [x29, #-0x88]
000000000076aca8	add	x11, x0, x1, lsl #3
000000000076acac	stp	x9, x10, [x29, #-0x88]
000000000076acb0	stur	x11, [x29, #-0x78]
000000000076acb4	cbz	x8, 0x76acd8
000000000076acb8	mov	x0, x8
000000000076acbc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000076acc0	b	0x76acd8
000000000076acc4	ldp	x8, x9, [x29, #-0x68]
000000000076acc8	cmp	x8, x9
000000000076accc	b.eq	0x76ace8
000000000076acd0	str	x26, [x8], #0x8
000000000076acd4	stur	x8, [x29, #-0x68]
000000000076acd8	ldr	x22, [x22, #0x8]
000000000076acdc	cmp	x22, x19
000000000076ace0	b.ne	0x76aad4
000000000076ace4	b	0x76adfc
000000000076ace8	ldur	x9, [x29, #-0x70]
000000000076acec	sub	x8, x8, x9
000000000076acf0	asr	x27, x8, #3
000000000076acf4	add	x9, x27, #0x1
000000000076acf8	lsr	x10, x9, #61
000000000076acfc	cbnz	x10, 0x76b19c
000000000076ad00	asr	x10, x8, #2
000000000076ad04	cmp	x10, x9
000000000076ad08	csel	x9, x10, x9, hi
000000000076ad0c	mov	x10, #0x7ffffffffffffff8
000000000076ad10	cmp	x8, x10
000000000076ad14	csel	x1, x9, x20, lo
000000000076ad18	cbz	x1, 0x76adb8
000000000076ad1c	ldr	x0, [sp, #0x10]
000000000076ad20	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid17HyperedgeTreeEdgeEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000076ad24	b	0x76adbc
000000000076ad28	mov	x0, #0x0
000000000076ad2c	add	x9, x0, x27, lsl #3
000000000076ad30	mov	x10, x9
000000000076ad34	str	x26, [x10], #0x8
000000000076ad38	ldp	x11, x8, [x29, #-0x88]
000000000076ad3c	cmp	x8, x11
000000000076ad40	b.eq	0x76aca8
000000000076ad44	ldr	x12, [x8, #-0x8]!
000000000076ad48	str	x12, [x9, #-0x8]!
000000000076ad4c	cmp	x8, x11
000000000076ad50	b.ne	0x76ad44
000000000076ad54	b	0x76aca4
000000000076ad58	mov	x0, #0x0
000000000076ad5c	add	x9, x0, x27, lsl #3
000000000076ad60	mov	x10, x9
000000000076ad64	str	x26, [x10], #0x8
000000000076ad68	ldp	x11, x8, [x29, #-0x88]
000000000076ad6c	cmp	x8, x11
000000000076ad70	b.eq	0x76aca8
000000000076ad74	ldr	x12, [x8, #-0x8]!
000000000076ad78	str	x12, [x9, #-0x8]!
000000000076ad7c	cmp	x8, x11
000000000076ad80	b.ne	0x76ad74
000000000076ad84	b	0x76aca4
000000000076ad88	mov	x0, #0x0
000000000076ad8c	add	x9, x0, x27, lsl #3
000000000076ad90	mov	x10, x9
000000000076ad94	str	x26, [x10], #0x8
000000000076ad98	ldp	x11, x8, [x29, #-0x70]
000000000076ad9c	cmp	x8, x11
000000000076ada0	b.eq	0x76ade8
000000000076ada4	ldr	x12, [x8, #-0x8]!
000000000076ada8	str	x12, [x9, #-0x8]!
000000000076adac	cmp	x8, x11
; ... (truncated 292 instructions)
```

### `Avoid::IncSolver::satisfy()`

- **符号原名**：`__ZN5Avoid9IncSolver7satisfyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：514 行

```asm
0000000000782858	sub	sp, sp, #0x1b0
000000000078285c	stp	d9, d8, [sp, #0x140]
0000000000782860	stp	x28, x27, [sp, #0x150]
0000000000782864	stp	x26, x25, [sp, #0x160]
0000000000782868	stp	x24, x23, [sp, #0x170]
000000000078286c	stp	x22, x21, [sp, #0x180]
0000000000782870	stp	x20, x19, [sp, #0x190]
0000000000782874	stp	x29, x30, [sp, #0x1a0]
0000000000782878	add	x29, sp, #0x1a0
000000000078287c	mov	x19, x0
0000000000782880	bl	__ZN5Avoid9IncSolver11splitBlocksEv
0000000000782884	add	x20, x19, #0x38
0000000000782888	mov	x1, x20
000000000078288c	bl	__ZN5Avoid9IncSolver12mostViolatedERNSt3__16vectorIPNS_10ConstraintENS1_9allocatorIS4_EEEE
0000000000782890	stur	x0, [x29, #-0x70]
0000000000782894	cbz	x0, 0x782e44
0000000000782898	mov	x22, x0
000000000078289c	add	x21, x19, #0x48
00000000007828a0	adrp	x8, 491 ; 0x96d000
00000000007828a4	ldr	d8, [x8, #0x610]
00000000007828a8	mov	w27, #0x1
00000000007828ac	mov	x28, #0x7ffffffffffffff8
00000000007828b0	mov	x26, #0x1fffffffffffffff
00000000007828b4	ldrb	w8, [x22, #0x29]
00000000007828b8	cbz	w8, 0x7828c4
00000000007828bc	ldp	x24, x23, [x22]
00000000007828c0	b	0x782954
00000000007828c4	ldrb	w8, [x22, #0x2a]
00000000007828c8	cbnz	w8, 0x782e44
00000000007828cc	ldrb	w8, [x22, #0x2b]
00000000007828d0	ldr	x23, [x22, #0x8]
00000000007828d4	cbz	w8, 0x782914
00000000007828d8	ldr	x8, [x23, #0x30]
00000000007828dc	ldp	d1, d0, [x8, #0x8]
00000000007828e0	ldp	d2, d3, [x23, #0x20]
00000000007828e4	fmadd	d0, d0, d1, d3
00000000007828e8	fdiv	d0, d0, d2
00000000007828ec	ldr	d1, [x22, #0x10]
00000000007828f0	fnmsub	d0, d2, d0, d1
00000000007828f4	ldr	x24, [x22]
00000000007828f8	ldr	x8, [x24, #0x30]
00000000007828fc	ldp	d2, d1, [x8, #0x8]
0000000000782900	ldp	d3, d4, [x24, #0x20]
0000000000782904	fmadd	d1, d1, d2, d4
0000000000782908	fdiv	d1, d1, d3
000000000078290c	fmsub	d0, d3, d1, d0
0000000000782910	b	0x782944
0000000000782914	ldr	x8, [x23, #0x30]
0000000000782918	ldr	d0, [x8, #0x8]
000000000078291c	ldr	d1, [x23, #0x28]
0000000000782920	fadd	d0, d0, d1
0000000000782924	ldr	d1, [x22, #0x10]
0000000000782928	fsub	d0, d0, d1
000000000078292c	ldr	x24, [x22]
0000000000782930	ldr	x8, [x24, #0x30]
0000000000782934	ldr	d1, [x8, #0x8]
0000000000782938	ldr	d2, [x24, #0x28]
000000000078293c	fadd	d1, d1, d2
0000000000782940	fsub	d0, d0, d1
0000000000782944	fcmp	d0, d8
0000000000782948	b.pl	0x782e44
000000000078294c	ldrb	w8, [x22, #0x28]
0000000000782950	cbnz	w8, 0x782e44
0000000000782954	ldr	x25, [x24, #0x30]
0000000000782958	str	x25, [sp, #0x8]
000000000078295c	ldr	x1, [x23, #0x30]
0000000000782960	stur	x1, [x29, #-0x78]
0000000000782964	cmp	x25, x1
0000000000782968	b.eq	0x78297c
000000000078296c	mov	x0, x25
0000000000782970	mov	x2, x22
0000000000782974	bl	__ZN5Avoid5Block5mergeEPS0_PNS_10ConstraintE
0000000000782978	b	0x782dbc
000000000078297c	mov	x0, x25
0000000000782980	mov	x1, x23
0000000000782984	mov	x2, x24
0000000000782988	bl	__ZNK5Avoid5Block27isActiveDirectedPathBetweenEPKNS_8VariableES3_
000000000078298c	cbz	w0, 0x782998
0000000000782990	strb	w27, [x22, #0x2a]
0000000000782994	b	0x782dbc
0000000000782998	mov	x0, x25
000000000078299c	mov	x1, x24
00000000007829a0	mov	x2, x23
00000000007829a4	bl	__ZN5Avoid5Block16findMinLMBetweenEPNS_8VariableES2_
00000000007829a8	mov	x22, x0
00000000007829ac	add	x1, sp, #0x8
00000000007829b0	sub	x2, x29, #0x78
00000000007829b4	mov	x0, x25
00000000007829b8	mov	x3, x22
00000000007829bc	bl	__ZN5Avoid5Block5splitERPS0_S2_PNS_10ConstraintE
00000000007829c0	strb	w27, [x25, #0x30]
00000000007829c4	ldp	x8, x9, [x19, #0x40]
00000000007829c8	cmp	x8, x9
00000000007829cc	b.eq	0x7829dc
00000000007829d0	str	x22, [x8], #0x8
00000000007829d4	str	x8, [x19, #0x40]
00000000007829d8	b	0x782a60
00000000007829dc	ldr	x9, [x20]
00000000007829e0	sub	x8, x8, x9
00000000007829e4	asr	x23, x8, #3
00000000007829e8	add	x9, x23, #0x1
00000000007829ec	lsr	x10, x9, #61
00000000007829f0	cbnz	x10, 0x782dd4
00000000007829f4	asr	x10, x8, #2
00000000007829f8	cmp	x10, x9
00000000007829fc	csel	x9, x10, x9, hi
0000000000782a00	cmp	x8, x28
0000000000782a04	csel	x1, x9, x26, lo
0000000000782a08	cbz	x1, 0x782a18
0000000000782a0c	mov	x0, x21
0000000000782a10	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid10ConstraintEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000782a14	b	0x782a1c
0000000000782a18	mov	x0, #0x0
0000000000782a1c	add	x9, x0, x23, lsl #3
0000000000782a20	mov	x10, x9
0000000000782a24	str	x22, [x10], #0x8
0000000000782a28	ldp	x11, x8, [x19, #0x38]
0000000000782a2c	cmp	x8, x11
0000000000782a30	b.eq	0x782a48
0000000000782a34	ldr	x12, [x8, #-0x8]!
0000000000782a38	str	x12, [x9, #-0x8]!
0000000000782a3c	cmp	x8, x11
0000000000782a40	b.ne	0x782a34
0000000000782a44	ldr	x8, [x20]
0000000000782a48	add	x11, x0, x1, lsl #3
0000000000782a4c	stp	x9, x10, [x19, #0x38]
0000000000782a50	str	x11, [x19, #0x48]
0000000000782a54	cbz	x8, 0x782a60
0000000000782a58	mov	x0, x8
0000000000782a5c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000782a60	ldur	x2, [x29, #-0x70]
0000000000782a64	ldrb	w8, [x2, #0x2a]
0000000000782a68	cbnz	w8, 0x782b20
0000000000782a6c	ldrb	w9, [x2, #0x2b]
0000000000782a70	ldr	x8, [x2, #0x8]
0000000000782a74	cbz	w9, 0x782ab4
0000000000782a78	ldr	x9, [x8, #0x30]
0000000000782a7c	ldp	d1, d0, [x9, #0x8]
0000000000782a80	ldp	d2, d3, [x8, #0x20]
0000000000782a84	fmadd	d0, d0, d1, d3
0000000000782a88	fdiv	d0, d0, d2
0000000000782a8c	ldr	d1, [x2, #0x10]
0000000000782a90	fnmsub	d0, d2, d0, d1
0000000000782a94	ldr	x8, [x2]
0000000000782a98	ldr	x9, [x8, #0x30]
0000000000782a9c	ldp	d2, d1, [x9, #0x8]
0000000000782aa0	ldp	d3, d4, [x8, #0x20]
0000000000782aa4	fmadd	d1, d1, d2, d4
0000000000782aa8	fdiv	d1, d1, d3
0000000000782aac	fmsub	d0, d3, d1, d0
0000000000782ab0	b	0x782ae4
0000000000782ab4	ldr	x9, [x8, #0x30]
0000000000782ab8	ldr	d0, [x9, #0x8]
0000000000782abc	ldr	d1, [x8, #0x28]
0000000000782ac0	fadd	d0, d0, d1
0000000000782ac4	ldr	d1, [x2, #0x10]
0000000000782ac8	fsub	d0, d0, d1
0000000000782acc	ldr	x8, [x2]
0000000000782ad0	ldr	x9, [x8, #0x30]
0000000000782ad4	ldr	d1, [x9, #0x8]
0000000000782ad8	ldr	d2, [x8, #0x28]
0000000000782adc	fadd	d1, d1, d2
0000000000782ae0	fsub	d0, d0, d1
0000000000782ae4	fcmp	d0, #0.0
0000000000782ae8	b.ge	0x782b20
0000000000782aec	ldr	x24, [x19, #0x8]
0000000000782af0	ldr	x0, [sp, #0x8]
0000000000782af4	ldur	x1, [x29, #-0x78]
0000000000782af8	bl	__ZN5Avoid5Block5mergeEPS0_PNS_10ConstraintE
0000000000782afc	mov	x23, x0
0000000000782b00	ldr	x8, [x24, #0x10]
0000000000782b04	mov	x0, x24
0000000000782b08	ldr	x9, [x0, #0x18]!
0000000000782b0c	cmp	x8, x9
0000000000782b10	b.eq	0x782d18
0000000000782b14	str	x23, [x8], #0x8
0000000000782b18	str	x8, [x24, #0x10]
0000000000782b1c	b	0x782d9c
0000000000782b20	ldp	x8, x9, [x19, #0x40]
0000000000782b24	cmp	x8, x9
0000000000782b28	b.eq	0x782b38
0000000000782b2c	str	x2, [x8], #0x8
0000000000782b30	str	x8, [x19, #0x40]
0000000000782b34	b	0x782bc0
0000000000782b38	ldr	x9, [x20]
0000000000782b3c	sub	x8, x8, x9
0000000000782b40	asr	x22, x8, #3
0000000000782b44	add	x9, x22, #0x1
0000000000782b48	lsr	x10, x9, #61
0000000000782b4c	cbnz	x10, 0x782ff8
0000000000782b50	asr	x10, x8, #2
0000000000782b54	cmp	x10, x9
0000000000782b58	csel	x9, x10, x9, hi
0000000000782b5c	cmp	x8, x28
0000000000782b60	csel	x1, x9, x26, lo
0000000000782b64	cbz	x1, 0x782b78
0000000000782b68	mov	x0, x21
0000000000782b6c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid10ConstraintEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000782b70	ldur	x2, [x29, #-0x70]
0000000000782b74	b	0x782b7c
0000000000782b78	mov	x0, #0x0
0000000000782b7c	add	x9, x0, x22, lsl #3
0000000000782b80	mov	x10, x9
0000000000782b84	str	x2, [x10], #0x8
0000000000782b88	ldp	x11, x8, [x19, #0x38]
0000000000782b8c	cmp	x8, x11
0000000000782b90	b.eq	0x782ba8
0000000000782b94	ldr	x12, [x8, #-0x8]!
0000000000782b98	str	x12, [x9, #-0x8]!
0000000000782b9c	cmp	x8, x11
0000000000782ba0	b.ne	0x782b94
0000000000782ba4	ldr	x8, [x20]
0000000000782ba8	add	x11, x0, x1, lsl #3
0000000000782bac	stp	x9, x10, [x19, #0x38]
0000000000782bb0	str	x11, [x19, #0x48]
0000000000782bb4	cbz	x8, 0x782bc0
0000000000782bb8	mov	x0, x8
0000000000782bbc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000782bc0	ldr	x23, [x19, #0x8]
0000000000782bc4	ldr	x24, [sp, #0x8]
0000000000782bc8	ldr	x8, [x23, #0x10]
0000000000782bcc	mov	x0, x23
0000000000782bd0	ldr	x9, [x0, #0x18]!
0000000000782bd4	cmp	x8, x9
0000000000782bd8	b.eq	0x782be8
0000000000782bdc	str	x24, [x8], #0x8
0000000000782be0	str	x8, [x23, #0x10]
0000000000782be4	b	0x782c6c
0000000000782be8	add	x22, x23, #0x8
0000000000782bec	ldr	x9, [x22]
0000000000782bf0	sub	x8, x8, x9
0000000000782bf4	asr	x25, x8, #3
0000000000782bf8	add	x9, x25, #0x1
0000000000782bfc	lsr	x10, x9, #61
0000000000782c00	cbnz	x10, 0x782ff0
0000000000782c04	asr	x10, x8, #2
0000000000782c08	cmp	x10, x9
0000000000782c0c	csel	x9, x10, x9, hi
0000000000782c10	cmp	x8, x28
0000000000782c14	csel	x1, x9, x26, lo
0000000000782c18	cbz	x1, 0x782c24
0000000000782c1c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid5BlockEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000782c20	b	0x782c28
0000000000782c24	mov	x0, #0x0
0000000000782c28	add	x9, x0, x25, lsl #3
0000000000782c2c	mov	x10, x9
0000000000782c30	str	x24, [x10], #0x8
0000000000782c34	ldp	x11, x8, [x23, #0x8]
0000000000782c38	cmp	x8, x11
0000000000782c3c	b.eq	0x782c54
; ... (truncated 264 instructions)
```

### `Avoid::MinimumTerminalSpanningTree::constructInterleaved()`

- **符号原名**：`__ZN5Avoid27MinimumTerminalSpanningTree20constructInterleavedEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：501 行

```asm
000000000078a7f0	sub	sp, sp, #0xb0
000000000078a7f4	stp	d9, d8, [sp, #0x40]
000000000078a7f8	stp	x28, x27, [sp, #0x50]
000000000078a7fc	stp	x26, x25, [sp, #0x60]
000000000078a800	stp	x24, x23, [sp, #0x70]
000000000078a804	stp	x22, x21, [sp, #0x80]
000000000078a808	stp	x20, x19, [sp, #0x90]
000000000078a80c	stp	x29, x30, [sp, #0xa0]
000000000078a810	add	x29, sp, #0xa0
000000000078a814	mov	x19, x0
000000000078a818	add	x0, x0, #0x28
000000000078a81c	ldr	x1, [x19, #0x10]
000000000078a820	add	x20, x19, #0x18
000000000078a824	mov	x2, x20
000000000078a828	bl	__ZNSt3__16__treeIPN5Avoid7VertInfENS_4lessIS3_EENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SG_
000000000078a82c	ldr	x8, [x19]
000000000078a830	add	x0, x8, #0xc8
000000000078a834	bl	__ZN5Avoid11VertInfList3endEv
000000000078a838	mov	x21, x0
000000000078a83c	ldr	x8, [x19]
000000000078a840	add	x0, x8, #0xc8
000000000078a844	bl	__ZN5Avoid11VertInfList10connsBeginEv
000000000078a848	cmp	x0, x21
000000000078a84c	b.eq	0x78a87c
000000000078a850	mov	x22, x0
000000000078a854	mov	x23, #0x7fefffffffffffff
000000000078a858	str	x23, [x22, #0xc0]
000000000078a85c	str	xzr, [x22, #0xa8]
000000000078a860	mov	x0, x22
000000000078a864	mov	x1, #0x0
000000000078a868	bl	__ZN5Avoid7VertInf18setTreeRootPointerEPPS0_
000000000078a86c	str	xzr, [x22, #0xb0]
000000000078a870	ldr	x22, [x22, #0x30]
000000000078a874	cmp	x22, x21
000000000078a878	b.ne	0x78a858
000000000078a87c	ldr	x26, [x19, #0x10]
000000000078a880	cmp	x26, x20
000000000078a884	b.eq	0x78a9b0
000000000078a888	add	x25, x19, #0xd0
000000000078a88c	add	x21, x19, #0xe8
000000000078a890	add	x22, x19, #0xf8
000000000078a894	mov	x27, #0x7ffffffffffffff8
000000000078a898	mov	x28, #0x1fffffffffffffff
000000000078a89c	ldr	x23, [x26, #0x20]
000000000078a8a0	str	xzr, [x23, #0xc0]
000000000078a8a4	mov	x0, x23
000000000078a8a8	mov	x1, x23
000000000078a8ac	bl	__ZN5Avoid7VertInf19makeTreeRootPointerEPS0_
000000000078a8b0	mov	x24, x0
000000000078a8b4	mov	w0, #0x18
000000000078a8b8	bl	0x889298 ; symbol stub for: __Znwm
000000000078a8bc	stp	x25, x24, [x0, #0x8]
000000000078a8c0	ldr	x8, [x19, #0xd0]
000000000078a8c4	str	x8, [x0]
000000000078a8c8	str	x0, [x8, #0x8]
000000000078a8cc	str	x0, [x19, #0xd0]
000000000078a8d0	ldr	x8, [x19, #0xe0]
000000000078a8d4	add	x8, x8, #0x1
000000000078a8d8	str	x8, [x19, #0xe0]
000000000078a8dc	ldp	x8, x9, [x19, #0xf0]
000000000078a8e0	cmp	x8, x9
000000000078a8e4	b.eq	0x78a8f4
000000000078a8e8	str	x23, [x8], #0x8
000000000078a8ec	str	x8, [x19, #0xf0]
000000000078a8f0	b	0x78a978
000000000078a8f4	ldr	x9, [x21]
000000000078a8f8	sub	x8, x8, x9
000000000078a8fc	asr	x24, x8, #3
000000000078a900	add	x9, x24, #0x1
000000000078a904	lsr	x10, x9, #61
000000000078a908	cbnz	x10, 0x78af90
000000000078a90c	asr	x10, x8, #2
000000000078a910	cmp	x10, x9
000000000078a914	csel	x9, x10, x9, hi
000000000078a918	cmp	x8, x27
000000000078a91c	csel	x1, x9, x28, lo
000000000078a920	cbz	x1, 0x78a930
000000000078a924	mov	x0, x22
000000000078a928	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid7VertInfEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000078a92c	b	0x78a934
000000000078a930	mov	x0, #0x0
000000000078a934	add	x9, x0, x24, lsl #3
000000000078a938	mov	x10, x9
000000000078a93c	str	x23, [x10], #0x8
000000000078a940	ldp	x11, x8, [x19, #0xe8]
000000000078a944	cmp	x8, x11
000000000078a948	b.eq	0x78a960
000000000078a94c	ldr	x12, [x8, #-0x8]!
000000000078a950	str	x12, [x9, #-0x8]!
000000000078a954	cmp	x8, x11
000000000078a958	b.ne	0x78a94c
000000000078a95c	ldr	x8, [x21]
000000000078a960	add	x11, x0, x1, lsl #3
000000000078a964	stp	x9, x10, [x19, #0xe8]
000000000078a968	str	x11, [x19, #0xf8]
000000000078a96c	cbz	x8, 0x78a978
000000000078a970	mov	x0, x8
000000000078a974	bl	0x889280 ; symbol stub for: __ZdlPv
000000000078a978	ldr	x9, [x26, #0x8]
000000000078a97c	cbz	x9, 0x78a990
000000000078a980	mov	x8, x9
000000000078a984	ldr	x9, [x9]
000000000078a988	cbnz	x9, 0x78a980
000000000078a98c	b	0x78a9a4
000000000078a990	ldr	x8, [x26, #0x10]
000000000078a994	ldr	x9, [x8]
000000000078a998	cmp	x9, x26
000000000078a99c	mov	x26, x8
000000000078a9a0	b.ne	0x78a990
000000000078a9a4	mov	x26, x8
000000000078a9a8	cmp	x8, x20
000000000078a9ac	b.ne	0x78a89c
000000000078a9b0	ldr	x8, [x19]
000000000078a9b4	add	x0, x8, #0x90
000000000078a9b8	bl	__ZN5Avoid8EdgeList5beginEv
000000000078a9bc	mov	x20, x0
000000000078a9c0	ldr	x8, [x19]
000000000078a9c4	add	x0, x8, #0x90
000000000078a9c8	bl	__ZN5Avoid8EdgeList3endEv
000000000078a9cc	cmp	x20, x0
000000000078a9d0	b.eq	0x78a9e8
000000000078a9d4	mov	x0, x20
000000000078a9d8	mov	w1, #0x0
000000000078a9dc	bl	__ZN5Avoid7EdgeInf19setHyperedgeSegmentEb
000000000078a9e0	ldr	x20, [x20, #0x8]
000000000078a9e4	b	0x78a9c0
000000000078a9e8	mov	x20, x19
000000000078a9ec	ldp	x25, x8, [x20, #0xe8]!
000000000078a9f0	sub	x9, x8, x25
000000000078a9f4	cmp	x9, #0x9
000000000078a9f8	b.lt	0x78aa34
000000000078a9fc	asr	x21, x9, #3
000000000078aa00	sub	x8, x21, #0x2
000000000078aa04	lsr	x8, x8, #1
000000000078aa08	add	x23, x8, #0x1
000000000078aa0c	add	x22, x25, x8, lsl #3
000000000078aa10	add	x1, sp, #0x20
000000000078aa14	mov	x0, x25
000000000078aa18	mov	x2, x21
000000000078aa1c	mov	x3, x22
000000000078aa20	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN5Avoid14HeapCmpVertInfENS_11__wrap_iterIPPNS2_7VertInfEEEEEvT1_OT0_NS_15iterator_traitsISA_E15difference_typeESA_
000000000078aa24	sub	x22, x22, #0x8
000000000078aa28	sub	x23, x23, #0x1
000000000078aa2c	cbnz	x23, 0x78aa10
000000000078aa30	ldp	x25, x8, [x19, #0xe8]
000000000078aa34	cmp	x25, x8
000000000078aa38	b.eq	0x78af00
000000000078aa3c	add	x9, x19, #0x108
000000000078aa40	str	x9, [sp, #0x18]
000000000078aa44	adrp	x9, 483 ; 0x96d000
000000000078aa48	add	x9, x9, #0x784
000000000078aa4c	ldrh	w28, [x9]
000000000078aa50	add	x10, x19, #0x118
000000000078aa54	add	x9, x19, #0xf8
000000000078aa58	stp	x10, x9, [sp, #0x8]
000000000078aa5c	add	x22, sp, #0x20
000000000078aa60	fmov	d9, #0.50000000
000000000078aa64	ldr	x24, [x25]
000000000078aa68	ldp	x9, x10, [x19, #0x108]
000000000078aa6c	cmp	x9, x10
000000000078aa70	b.eq	0x78aa90
000000000078aa74	ldr	d8, [x24, #0xc0]
000000000078aa78	ldr	x0, [x9]
000000000078aa7c	bl	__ZNK5Avoid7EdgeInf8mtstDistEv
000000000078aa80	fmul	d0, d0, d9
000000000078aa84	fcmp	d8, d0
000000000078aa88	b.ge	0x78ab40
000000000078aa8c	ldp	x25, x8, [x19, #0xe8]
000000000078aa90	sub	x9, x8, x25
000000000078aa94	cmp	x9, #0x9
000000000078aa98	b.lt	0x78ab9c
000000000078aa9c	mov	x12, #0x0
000000000078aaa0	asr	x10, x9, #3
000000000078aaa4	ldr	x9, [x25]
000000000078aaa8	sub	x11, x10, #0x2
000000000078aaac	lsr	x11, x11, #1
000000000078aab0	mov	x1, x25
000000000078aab4	mov	x13, x1
000000000078aab8	add	x14, x1, x12, lsl #3
000000000078aabc	add	x1, x14, #0x8
000000000078aac0	lsl	x14, x12, #1
000000000078aac4	mov	w15, #0x1
000000000078aac8	bfi	x15, x12, #1, #63
000000000078aacc	mov	x12, x15
000000000078aad0	add	x14, x14, #0x2
000000000078aad4	cmp	x14, x10
000000000078aad8	b.ge	0x78ab00
000000000078aadc	ldr	x16, [x1]
000000000078aae0	mov	x15, x1
000000000078aae4	ldr	x17, [x15, #0x8]!
000000000078aae8	ldr	d0, [x16, #0xc0]
000000000078aaec	ldr	d1, [x17, #0xc0]
000000000078aaf0	fcmp	d0, d1
000000000078aaf4	b.le	0x78ab00
000000000078aaf8	mov	x1, x15
000000000078aafc	mov	x12, x14
000000000078ab00	ldr	x14, [x1]
000000000078ab04	str	x14, [x13]
000000000078ab08	cmp	x12, x11
000000000078ab0c	b.le	0x78aab4
000000000078ab10	sub	x8, x8, #0x8
000000000078ab14	cmp	x1, x8
000000000078ab18	b.eq	0x78ab98
000000000078ab1c	ldr	x10, [x8]
000000000078ab20	str	x10, [x1], #0x8
000000000078ab24	str	x9, [x8]
000000000078ab28	sub	x8, x1, x25
000000000078ab2c	asr	x3, x8, #3
000000000078ab30	add	x2, sp, #0x20
000000000078ab34	mov	x0, x25
000000000078ab38	bl	__ZNSt3__19__sift_upB8ue170006INS_17_ClassicAlgPolicyERN5Avoid14HeapCmpVertInfENS_11__wrap_iterIPPNS2_7VertInfEEEEEvT1_SA_OT0_NS_15iterator_traitsISA_E15difference_typeE
000000000078ab3c	b	0x78ab9c
000000000078ab40	ldp	x25, x21, [x19, #0x108]
000000000078ab44	ldr	x24, [x25]
000000000078ab48	sub	x8, x21, x25
000000000078ab4c	cmp	x8, #0x9
000000000078ab50	b.lt	0x78aec8
000000000078ab54	lsr	x2, x8, #3
000000000078ab58	add	x1, sp, #0x20
000000000078ab5c	mov	x0, x25
000000000078ab60	bl	__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyERN5Avoid10CmpEdgeInfENS_11__wrap_iterIPPNS2_7EdgeInfEEEEET1_SA_OT0_NS_15iterator_traitsISA_E15difference_typeE
000000000078ab64	mov	x1, x0
000000000078ab68	sub	x8, x21, #0x8
000000000078ab6c	cmp	x8, x0
000000000078ab70	b.eq	0x78aec4
000000000078ab74	ldr	x9, [x8]
000000000078ab78	str	x9, [x1], #0x8
000000000078ab7c	str	x24, [x8]
000000000078ab80	sub	x8, x1, x25
000000000078ab84	asr	x3, x8, #3
000000000078ab88	add	x2, sp, #0x20
000000000078ab8c	mov	x0, x25
000000000078ab90	bl	__ZNSt3__19__sift_upB8ue170006INS_17_ClassicAlgPolicyERN5Avoid10CmpEdgeInfENS_11__wrap_iterIPPNS2_7EdgeInfEEEEEvT1_SA_OT0_NS_15iterator_traitsISA_E15difference_typeE
000000000078ab94	b	0x78aec8
000000000078ab98	str	x9, [x1]
000000000078ab9c	ldr	x8, [x19, #0xf0]
000000000078aba0	sub	x8, x8, #0x8
000000000078aba4	str	x8, [x19, #0xf0]
000000000078aba8	ldr	x2, [x24, #0xa8]
000000000078abac	add	x8, sp, #0x20
000000000078abb0	mov	x0, x19
000000000078abb4	mov	x1, x24
000000000078abb8	bl	__ZN5Avoid27MinimumTerminalSpanningTree28getOrthogonalEdgesFromVertexEPNS_7VertInfES2_
000000000078abbc	ldr	x23, [sp, #0x28]
000000000078abc0	cmp	x23, x22
000000000078abc4	b.eq	0x78aeb8
000000000078abc8	ldp	x25, x26, [x23, #0x10]
000000000078abcc	ldrh	w8, [x26, #0xe]
000000000078abd0	tst	w28, w8
000000000078abd4	b.ne	0x78abe4
; ... (truncated 251 instructions)
```

### `Avoid::processEventVert(Avoid::Router*, std::__1::set<Avoid::Node*, Avoid::CmpNodePos, std::__1::allocator<Avoid::Node*>>&, Avoid::SegmentListWrapper&, Avoid::Event*, unsigned int)`

- **符号原名**：`__ZN5AvoidL16processEventVertEPNS_6RouterERNSt3__13setIPNS_4NodeENS_10CmpNodePosENS2_9allocatorIS5_EEEERNS_18SegmentListWrapperEPNS_5EventEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：468 行

```asm
00000000007712b4	stp	d11, d10, [sp, #-0x80]!
00000000007712b8	stp	d9, d8, [sp, #0x10]
00000000007712bc	stp	x28, x27, [sp, #0x20]
00000000007712c0	stp	x26, x25, [sp, #0x30]
00000000007712c4	stp	x24, x23, [sp, #0x40]
00000000007712c8	stp	x22, x21, [sp, #0x50]
00000000007712cc	stp	x20, x19, [sp, #0x60]
00000000007712d0	stp	x29, x30, [sp, #0x70]
00000000007712d4	add	x29, sp, #0x70
00000000007712d8	sub	sp, sp, #0x2e0
00000000007712dc	mov	x20, x3
00000000007712e0	mov	x19, x1
00000000007712e4	mov	x22, x0
00000000007712e8	ldr	x0, [x3, #0x8]
00000000007712ec	stur	x0, [x29, #-0x78]
00000000007712f0	cmp	w4, #0x3
00000000007712f4	b.eq	0x7715b4
00000000007712f8	mov	x23, x4
00000000007712fc	mov	x21, x2
0000000000771300	cmp	w4, #0x2
0000000000771304	b.eq	0x771320
0000000000771308	cmp	w23, #0x1
000000000077130c	b.ne	0x771944
0000000000771310	ldr	w8, [x20]
0000000000771314	cmp	w8, #0x1
0000000000771318	b.eq	0x77132c
000000000077131c	b	0x771944
0000000000771320	ldr	w8, [x20]
0000000000771324	cmp	w8, #0x3
0000000000771328	b.ne	0x7713e8
000000000077132c	sub	x1, x29, #0x78
0000000000771330	sub	x2, x29, #0x78
0000000000771334	mov	x0, x19
0000000000771338	bl	__ZNSt3__16__treeIPN5Avoid4NodeENS1_10CmpNodePosENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000077133c	mov	x8, x0
0000000000771340	ldur	x0, [x29, #-0x78]
0000000000771344	str	x8, [x0, #0x58]
0000000000771348	ldr	x9, [x19]
000000000077134c	cmp	x9, x8
0000000000771350	b.eq	0x771390
0000000000771354	ldr	x10, [x8]
0000000000771358	cbz	x10, 0x77136c
000000000077135c	mov	x9, x10
0000000000771360	ldr	x10, [x10, #0x8]
0000000000771364	cbnz	x10, 0x77135c
0000000000771368	b	0x771380
000000000077136c	ldr	x9, [x8, #0x10]
0000000000771370	ldr	x10, [x9]
0000000000771374	cmp	x10, x8
0000000000771378	mov	x8, x9
000000000077137c	b.eq	0x77136c
0000000000771380	ldr	x8, [x9, #0x20]
0000000000771384	str	x8, [x0, #0x48]
0000000000771388	str	x0, [x8, #0x50]
000000000077138c	ldr	x8, [x0, #0x58]
0000000000771390	ldr	x10, [x8, #0x8]
0000000000771394	cbz	x10, 0x7713a8
0000000000771398	mov	x9, x10
000000000077139c	ldr	x10, [x10]
00000000007713a0	cbnz	x10, 0x771398
00000000007713a4	b	0x7713bc
00000000007713a8	ldr	x9, [x8, #0x10]
00000000007713ac	ldr	x10, [x9]
00000000007713b0	cmp	x10, x8
00000000007713b4	mov	x8, x9
00000000007713b8	b.ne	0x7713a8
00000000007713bc	add	x8, x19, #0x8
00000000007713c0	cmp	x9, x8
00000000007713c4	b.eq	0x7713d4
00000000007713c8	ldr	x8, [x9, #0x20]
00000000007713cc	str	x8, [x0, #0x50]
00000000007713d0	str	x0, [x8, #0x48]
00000000007713d4	cmp	w23, #0x3
00000000007713d8	b.eq	0x7715b4
00000000007713dc	cmp	w23, #0x2
00000000007713e0	b.ne	0x771944
00000000007713e4	ldr	w8, [x20]
00000000007713e8	cmp	w8, #0x5
00000000007713ec	b.eq	0x771400
00000000007713f0	cmp	w8, #0x3
00000000007713f4	b.eq	0x7715c8
00000000007713f8	cmp	w8, #0x1
00000000007713fc	b.ne	0x7718dc
0000000000771400	cmp	w8, #0x1
0000000000771404	mov	w8, #0x40
0000000000771408	mov	w9, #0x30
000000000077140c	csel	x8, x9, x8, eq
0000000000771410	ldr	d8, [x0, x8]
0000000000771414	ldr	d10, [x0, #0x28]
0000000000771418	stp	d10, d8, [x29, #-0x88]
000000000077141c	ldr	d9, [x0, #0x38]
0000000000771420	stur	d9, [x29, #-0x90]
0000000000771424	sub	x2, x29, #0x98
0000000000771428	sub	x3, x29, #0xa0
000000000077142c	sub	x4, x29, #0xa8
0000000000771430	sub	x5, x29, #0xb0
0000000000771434	mov	x1, #0x0
0000000000771438	fmov	d0, d8
000000000077143c	bl	__ZN5Avoid4Node27findFirstPointAboveAndBelowEmdRdS1_S1_S1_
0000000000771440	ldp	d0, d1, [x29, #-0xb0]
0000000000771444	fcmp	d1, d0
0000000000771448	b.ge	0x771670
000000000077144c	ldur	d2, [x29, #-0x98]
0000000000771450	fcmp	d1, d2
0000000000771454	fccmp	d1, d10, #0x8, gt
0000000000771458	b.lt	0x771500
000000000077145c	stp	d2, d1, [sp, #0x148]
0000000000771460	str	d8, [sp, #0x158]
0000000000771464	mov	w8, #0x1
0000000000771468	strb	w8, [sp, #0x160]
000000000077146c	add	x25, sp, #0x148
0000000000771470	add	x8, x25, #0x28
0000000000771474	stp	x8, xzr, [sp, #0x168]
0000000000771478	add	x8, x25, #0x40
000000000077147c	stp	xzr, xzr, [sp, #0x188]
0000000000771480	stp	xzr, x8, [sp, #0x178]
0000000000771484	add	x1, sp, #0x148
0000000000771488	mov	x0, x21
000000000077148c	bl	__ZN5Avoid18SegmentListWrapper6insertENS_11LineSegmentE
0000000000771490	mov	x23, x0
0000000000771494	add	x24, x25, #0x20
0000000000771498	add	x0, x25, #0x38
000000000077149c	ldr	x1, [sp, #0x188]
00000000007714a0	bl	__ZNSt3__16__treeIN5Avoid10PosVertInfENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000007714a4	ldr	x1, [sp, #0x170]
00000000007714a8	mov	x0, x24
00000000007714ac	bl	__ZNSt3__16__treeIPN5Avoid7VertInfENS1_10CmpVertInfENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000007714b0	mov	w0, #0x108
00000000007714b4	bl	0x889298 ; symbol stub for: __Znwm
00000000007714b8	mov	x24, x0
00000000007714bc	sub	x0, x29, #0xc8
00000000007714c0	fmov	d0, d10
00000000007714c4	fmov	d1, d8
00000000007714c8	bl	__ZN5Avoid5PointC1Edd
00000000007714cc	adrp	x2, 641 ; 0x9f2000
00000000007714d0	add	x2, x2, #0xa50
00000000007714d4	sub	x3, x29, #0xc8
00000000007714d8	mov	x0, x24
00000000007714dc	mov	x1, x22
00000000007714e0	mov	w4, #0x1
00000000007714e4	bl	__ZN5Avoid7VertInfC1EPNS_6RouterERKNS_6VertIDERKNS_5PointEb
00000000007714e8	str	x24, [sp, #0x140]
00000000007714ec	add	x0, x23, #0x20
00000000007714f0	add	x1, sp, #0x140
00000000007714f4	add	x2, sp, #0x140
00000000007714f8	bl	__ZNSt3__16__treeIPN5Avoid7VertInfENS1_10CmpVertInfENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000007714fc	ldur	d0, [x29, #-0xb0]
0000000000771500	ldur	d1, [x29, #-0xa0]
0000000000771504	fcmp	d0, d1
0000000000771508	b.pl	0x7718dc
000000000077150c	fcmp	d0, d9
0000000000771510	b.hi	0x7718dc
0000000000771514	stp	d0, d1, [sp, #0xf0]
0000000000771518	str	d8, [sp, #0x100]
000000000077151c	mov	w8, #0x1
0000000000771520	strb	w8, [sp, #0x108]
0000000000771524	add	x24, sp, #0xf0
0000000000771528	add	x8, x24, #0x28
000000000077152c	stp	x8, xzr, [sp, #0x110]
0000000000771530	add	x8, x24, #0x40
0000000000771534	stp	xzr, xzr, [sp, #0x130]
0000000000771538	stp	xzr, x8, [sp, #0x120]
000000000077153c	add	x1, sp, #0xf0
0000000000771540	mov	x0, x21
0000000000771544	bl	__ZN5Avoid18SegmentListWrapper6insertENS_11LineSegmentE
0000000000771548	mov	x21, x0
000000000077154c	add	x23, x24, #0x20
0000000000771550	add	x0, x24, #0x38
0000000000771554	ldr	x1, [sp, #0x130]
0000000000771558	bl	__ZNSt3__16__treeIN5Avoid10PosVertInfENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000077155c	ldr	x1, [sp, #0x118]
0000000000771560	mov	x0, x23
0000000000771564	bl	__ZNSt3__16__treeIPN5Avoid7VertInfENS1_10CmpVertInfENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000771568	mov	w0, #0x108
000000000077156c	bl	0x889298 ; symbol stub for: __Znwm
0000000000771570	mov	x23, x0
0000000000771574	sub	x0, x29, #0xc8
0000000000771578	fmov	d0, d9
000000000077157c	fmov	d1, d8
0000000000771580	bl	__ZN5Avoid5PointC1Edd
0000000000771584	adrp	x2, 641 ; 0x9f2000
0000000000771588	add	x2, x2, #0xa50
000000000077158c	sub	x3, x29, #0xc8
0000000000771590	mov	x0, x23
0000000000771594	mov	x1, x22
0000000000771598	mov	w4, #0x1
000000000077159c	bl	__ZN5Avoid7VertInfC1EPNS_6RouterERKNS_6VertIDERKNS_5PointEb
00000000007715a0	str	x23, [sp, #0x140]
00000000007715a4	add	x0, x21, #0x20
00000000007715a8	add	x1, sp, #0x140
00000000007715ac	add	x2, sp, #0x140
00000000007715b0	b	0x771898
00000000007715b4	ldr	w8, [x20]
00000000007715b8	cmp	w8, #0x5
00000000007715bc	b.ne	0x771944
00000000007715c0	mov	w8, #0x0
00000000007715c4	b	0x7718f0
00000000007715c8	ldr	x8, [x20, #0x8]
00000000007715cc	ldr	x24, [x8, #0x10]
00000000007715d0	add	x23, x24, #0x10
00000000007715d4	mov	x1, #0x0
00000000007715d8	bl	__ZN5Avoid4Node15firstPointAboveEm
00000000007715dc	stur	d0, [x29, #-0xc8]
00000000007715e0	ldur	x0, [x29, #-0x78]
00000000007715e4	mov	x1, #0x0
00000000007715e8	bl	__ZN5Avoid4Node15firstPointBelowEm
00000000007715ec	fmov	d8, d0
00000000007715f0	stur	d0, [x29, #-0x80]
00000000007715f4	ldur	x0, [x29, #-0x78]
00000000007715f8	mov	x1, #0x0
00000000007715fc	bl	__ZN5Avoid4Node13isInsideShapeEm
0000000000771600	mov	x25, x0
0000000000771604	ldr	w8, [x24, #0xc8]
0000000000771608	tbz	w8, #0x2, 0x7717d4
000000000077160c	ldur	d0, [x29, #-0xc8]
0000000000771610	ldr	d1, [x23]
0000000000771614	fcmp	d0, d1
0000000000771618	b.pl	0x7717d4
000000000077161c	add	x3, x20, #0x10
0000000000771620	add	x27, sp, #0xa0
0000000000771624	add	x0, sp, #0xa0
0000000000771628	sub	x1, x29, #0xc8
000000000077162c	mov	x2, x23
0000000000771630	mov	w4, #0x1
0000000000771634	mov	x5, #0x0
0000000000771638	mov	x6, x24
000000000077163c	bl	__ZN5Avoid11LineSegmentC2ERKdS2_S2_bPNS_7VertInfES4_
0000000000771640	add	x1, sp, #0xa0
0000000000771644	mov	x0, x21
0000000000771648	bl	__ZN5Avoid18SegmentListWrapper6insertENS_11LineSegmentE
000000000077164c	mov	x26, x0
0000000000771650	add	x0, x27, #0x38
0000000000771654	ldr	x1, [sp, #0xe0]
0000000000771658	bl	__ZNSt3__16__treeIN5Avoid10PosVertInfENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000077165c	add	x0, x27, #0x20
0000000000771660	ldr	x1, [sp, #0xc8]
0000000000771664	bl	__ZNSt3__16__treeIPN5Avoid7VertInfENS1_10CmpVertInfENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000771668	ldr	w8, [x24, #0xc8]
000000000077166c	b	0x7717d8
0000000000771670	mov	w0, #0x108
0000000000771674	bl	0x889298 ; symbol stub for: __Znwm
0000000000771678	mov	x24, x0
000000000077167c	sub	x0, x29, #0xc8
0000000000771680	fmov	d0, d10
0000000000771684	fmov	d1, d8
0000000000771688	bl	__ZN5Avoid5PointC1Edd
000000000077168c	adrp	x2, 641 ; 0x9f2000
0000000000771690	add	x2, x2, #0xa50
0000000000771694	sub	x3, x29, #0xc8
0000000000771698	mov	x0, x24
; ... (truncated 218 instructions)
```

### `Avoid::ConnRef::generateCheckpointsPath(std::__1::vector<Avoid::Point, std::__1::allocator<Avoid::Point>>&, std::__1::vector<Avoid::VertInf*, std::__1::allocator<Avoid::VertInf*>>&)`

- **符号原名**：`__ZN5Avoid7ConnRef23generateCheckpointsPathERNSt3__16vectorINS_5PointENS1_9allocatorIS3_EEEERNS2_IPNS_7VertInfENS4_IS9_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：447 行

```asm
000000000079db00	sub	sp, sp, #0xb0
000000000079db04	stp	x28, x27, [sp, #0x50]
000000000079db08	stp	x26, x25, [sp, #0x60]
000000000079db0c	stp	x24, x23, [sp, #0x70]
000000000079db10	stp	x22, x21, [sp, #0x80]
000000000079db14	stp	x20, x19, [sp, #0x90]
000000000079db18	stp	x29, x30, [sp, #0xa0]
000000000079db1c	add	x29, sp, #0xa0
000000000079db20	mov	x20, x2
000000000079db24	mov	x19, x1
000000000079db28	mov	x21, x0
000000000079db2c	stp	xzr, xzr, [sp, #0x38]
000000000079db30	str	xzr, [sp, #0x48]
000000000079db34	ldp	x1, x2, [x0, #0x130]
000000000079db38	sub	x8, x2, x1
000000000079db3c	asr	x3, x8, #3
000000000079db40	add	x23, sp, #0x38
000000000079db44	add	x0, sp, #0x38
000000000079db48	bl	__ZNSt3__16vectorIPN5Avoid7VertInfENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
000000000079db4c	ldr	x1, [sp, #0x38]
000000000079db50	ldr	x8, [x21, #0xe0]
000000000079db54	str	x8, [sp, #0x30]
000000000079db58	add	x0, sp, #0x38
000000000079db5c	add	x2, sp, #0x30
000000000079db60	bl	__ZNSt3__16vectorIPN5Avoid7VertInfENS_9allocatorIS3_EEE6insertENS_11__wrap_iterIPKS3_EEOS3_
000000000079db64	ldr	x22, [x21, #0xe8]
000000000079db68	ldp	x10, x8, [sp, #0x40]
000000000079db6c	cmp	x10, x8
000000000079db70	b.hs	0x79db80
000000000079db74	str	x22, [x10], #0x8
000000000079db78	str	x10, [sp, #0x40]
000000000079db7c	b	0x79dc0c
000000000079db80	ldr	x9, [sp, #0x38]
000000000079db84	sub	x10, x10, x9
000000000079db88	asr	x24, x10, #3
000000000079db8c	add	x10, x24, #0x1
000000000079db90	lsr	x11, x10, #61
000000000079db94	cbnz	x11, 0x79e18c
000000000079db98	mov	x11, #0x7ffffffffffffff8
000000000079db9c	sub	x8, x8, x9
000000000079dba0	asr	x9, x8, #2
000000000079dba4	cmp	x9, x10
000000000079dba8	csel	x9, x9, x10, hi
000000000079dbac	cmp	x8, x11
000000000079dbb0	mov	x8, #0x1fffffffffffffff
000000000079dbb4	csel	x1, x9, x8, lo
000000000079dbb8	cbz	x1, 0x79dbc8
000000000079dbbc	add	x0, x23, #0x10
000000000079dbc0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid7VertInfEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000079dbc4	b	0x79dbcc
000000000079dbc8	mov	x0, #0x0
000000000079dbcc	add	x9, x0, x24, lsl #3
000000000079dbd0	add	x8, x0, x1, lsl #3
000000000079dbd4	mov	x10, x9
000000000079dbd8	str	x22, [x10], #0x8
000000000079dbdc	ldp	x11, x0, [sp, #0x38]
000000000079dbe0	cmp	x0, x11
000000000079dbe4	b.eq	0x79dbfc
000000000079dbe8	ldr	x12, [x0, #-0x8]!
000000000079dbec	str	x12, [x9, #-0x8]!
000000000079dbf0	cmp	x0, x11
000000000079dbf4	b.ne	0x79dbe8
000000000079dbf8	ldr	x0, [sp, #0x38]
000000000079dbfc	stp	x9, x10, [sp, #0x38]
000000000079dc00	str	x8, [sp, #0x48]
000000000079dc04	cbz	x0, 0x79dc0c
000000000079dc08	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079dc0c	ldr	x8, [x19]
000000000079dc10	str	x8, [x19, #0x8]
000000000079dc14	ldr	x9, [x20]
000000000079dc18	str	x9, [x20, #0x8]
000000000079dc1c	ldr	x9, [x21, #0xe0]
000000000079dc20	add	x22, x9, #0x10
000000000079dc24	mov	x24, x19
000000000079dc28	ldr	x9, [x24, #0x10]!
000000000079dc2c	cmp	x8, x9
000000000079dc30	b.eq	0x79dc4c
000000000079dc34	ldr	q0, [x22]
000000000079dc38	ldr	x9, [x22, #0x10]
000000000079dc3c	str	x9, [x8, #0x10]
000000000079dc40	str	q0, [x8], #0x18
000000000079dc44	str	x8, [x19, #0x8]
000000000079dc48	b	0x79dcbc
000000000079dc4c	mov	x0, x24
000000000079dc50	mov	w1, #0x1
000000000079dc54	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN5Avoid5PointEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000079dc58	mov	w8, #0x18
000000000079dc5c	madd	x9, x1, x8, x0
000000000079dc60	ldr	q0, [x22]
000000000079dc64	ldr	x8, [x22, #0x10]
000000000079dc68	str	x8, [x0, #0x10]
000000000079dc6c	str	q0, [x0]
000000000079dc70	add	x10, x0, #0x18
000000000079dc74	ldp	x11, x8, [x19]
000000000079dc78	cmp	x8, x11
000000000079dc7c	b.eq	0x79dca8
000000000079dc80	ldur	q0, [x8, #-0x18]
000000000079dc84	ldur	x12, [x8, #-0xa]
000000000079dc88	sub	x13, x8, #0x18
000000000079dc8c	stur	x12, [x0, #-0xa]
000000000079dc90	stur	q0, [x0, #-0x18]
000000000079dc94	sub	x0, x0, #0x18
000000000079dc98	mov	x8, x13
000000000079dc9c	cmp	x13, x11
000000000079dca0	b.ne	0x79dc80
000000000079dca4	ldr	x8, [x19]
000000000079dca8	stp	x0, x10, [x19]
000000000079dcac	str	x9, [x19, #0x10]
000000000079dcb0	cbz	x8, 0x79dcbc
000000000079dcb4	mov	x0, x8
000000000079dcb8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079dcbc	ldr	x22, [x21, #0xe0]
000000000079dcc0	mov	x9, x20
000000000079dcc4	ldr	x8, [x9, #0x10]!
000000000079dcc8	str	x9, [sp, #0x28]
000000000079dccc	ldur	x10, [x9, #-0x8]
000000000079dcd0	cmp	x10, x8
000000000079dcd4	b.hs	0x79dce4
000000000079dcd8	str	x22, [x10], #0x8
000000000079dcdc	str	x10, [x20, #0x8]
000000000079dce0	b	0x79dd70
000000000079dce4	ldr	x9, [x20]
000000000079dce8	sub	x10, x10, x9
000000000079dcec	asr	x23, x10, #3
000000000079dcf0	add	x10, x23, #0x1
000000000079dcf4	lsr	x11, x10, #61
000000000079dcf8	cbnz	x11, 0x79e198
000000000079dcfc	mov	x11, #0x7ffffffffffffff8
000000000079dd00	sub	x8, x8, x9
000000000079dd04	asr	x9, x8, #2
000000000079dd08	cmp	x9, x10
000000000079dd0c	csel	x9, x9, x10, hi
000000000079dd10	cmp	x8, x11
000000000079dd14	mov	x8, #0x1fffffffffffffff
000000000079dd18	csel	x1, x9, x8, lo
000000000079dd1c	cbz	x1, 0x79dd2c
000000000079dd20	ldr	x0, [sp, #0x28]
000000000079dd24	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid7VertInfEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000079dd28	b	0x79dd30
000000000079dd2c	mov	x0, #0x0
000000000079dd30	add	x9, x0, x23, lsl #3
000000000079dd34	add	x8, x0, x1, lsl #3
000000000079dd38	mov	x10, x9
000000000079dd3c	str	x22, [x10], #0x8
000000000079dd40	ldp	x11, x0, [x20]
000000000079dd44	cmp	x0, x11
000000000079dd48	b.eq	0x79dd60
000000000079dd4c	ldr	x12, [x0, #-0x8]!
000000000079dd50	str	x12, [x9, #-0x8]!
000000000079dd54	cmp	x0, x11
000000000079dd58	b.ne	0x79dd4c
000000000079dd5c	ldr	x0, [x20]
000000000079dd60	stp	x9, x10, [x20]
000000000079dd64	str	x8, [x20, #0x10]
000000000079dd68	cbz	x0, 0x79dd70
000000000079dd6c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079dd70	ldp	x0, x8, [sp, #0x38]
000000000079dd74	sub	x9, x8, x0
000000000079dd78	cmp	x9, #0x9
000000000079dd7c	b.lo	0x79e130
000000000079dd80	str	x24, [sp, #0x20]
000000000079dd84	mov	x22, #0x0
000000000079dd88	adrp	x9, 464 ; 0x96d000
000000000079dd8c	add	x9, x9, #0x77e
000000000079dd90	ldrh	w28, [x9]
000000000079dd94	mov	w24, #0x1
000000000079dd98	mov	x27, #-0x5555555555555556
000000000079dd9c	movk	x27, #0xaaab
000000000079dda0	ldr	x26, [x0, x22, lsl #3]
000000000079dda4	ldr	x25, [x0, x24, lsl #3]
000000000079dda8	cbz	x22, 0x79ddcc
000000000079ddac	ldr	x9, [x21, #0x118]
000000000079ddb0	add	x9, x9, x22, lsl #5
000000000079ddb4	ldur	w1, [x9, #-0x4]
000000000079ddb8	cmp	w1, #0xf
000000000079ddbc	b.eq	0x79ddcc
000000000079ddc0	mov	x0, x26
000000000079ddc4	bl	__ZN5Avoid7VertInf20setVisibleDirectionsEj
000000000079ddc8	ldp	x0, x8, [sp, #0x38]
000000000079ddcc	add	x23, x24, #0x1
000000000079ddd0	sub	x8, x8, x0
000000000079ddd4	cmp	x23, x8, asr #3
000000000079ddd8	b.hs	0x79ddf8
000000000079dddc	ldr	x8, [x21, #0x118]
000000000079dde0	add	x8, x8, x24, lsl #5
000000000079dde4	ldur	w1, [x8, #-0x8]
000000000079dde8	cmp	w1, #0xf
000000000079ddec	b.eq	0x79ddf8
000000000079ddf0	mov	x0, x25
000000000079ddf4	bl	__ZN5Avoid7VertInf20setVisibleDirectionsEj
000000000079ddf8	add	x0, sp, #0x30
000000000079ddfc	bl	__ZN5Avoid9AStarPathC1Ev
000000000079de00	add	x0, sp, #0x30
000000000079de04	mov	x1, x21
000000000079de08	mov	x2, x26
000000000079de0c	mov	x3, x25
000000000079de10	mov	x4, #0x0
000000000079de14	bl	__ZN5Avoid9AStarPath6searchEPNS_7ConnRefEPNS_7VertInfES4_S4_
000000000079de18	cbz	x22, 0x79de28
000000000079de1c	mov	x0, x26
000000000079de20	mov	w1, #0xf
000000000079de24	bl	__ZN5Avoid7VertInf20setVisibleDirectionsEj
000000000079de28	ldp	x9, x8, [sp, #0x38]
000000000079de2c	sub	x8, x8, x9
000000000079de30	cmp	x23, x8, asr #3
000000000079de34	b.hs	0x79de44
000000000079de38	mov	x0, x25
000000000079de3c	mov	w1, #0xf
000000000079de40	bl	__ZN5Avoid7VertInf20setVisibleDirectionsEj
000000000079de44	mov	x0, x25
000000000079de48	mov	x1, x26
000000000079de4c	bl	__ZNK5Avoid7VertInf15pathLeadsBackToEPKS0_
000000000079de50	cmp	w0, #0x2
000000000079de54	b.lt	0x79df28
000000000079de58	ldp	x9, x8, [x19]
000000000079de5c	sub	x8, x8, x9
000000000079de60	asr	x8, x8, #3
000000000079de64	mul	x22, x8, x27
000000000079de68	sub	w8, w0, #0x1
000000000079de6c	add	x26, x22, x8
000000000079de70	mov	x0, x19
000000000079de74	mov	x1, x26
000000000079de78	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE6resizeEm
000000000079de7c	mov	x0, x20
000000000079de80	mov	x1, x26
000000000079de84	bl	__ZNSt3__16vectorIPN5Avoid7VertInfENS_9allocatorIS3_EEE6resizeEm
000000000079de88	ldp	x9, x8, [x19]
000000000079de8c	sub	x8, x8, x9
000000000079de90	asr	x8, x8, #3
000000000079de94	mul	x9, x8, x27
000000000079de98	sub	x8, x9, #0x1
000000000079de9c	cmp	x8, x22
000000000079dea0	b.lo	0x79df20
000000000079dea4	add	x9, x9, x9, lsl #1
000000000079dea8	lsl	x9, x9, #3
000000000079deac	ldr	x10, [x19]
000000000079deb0	add	x10, x10, x9
000000000079deb4	ldr	q0, [x25, #0x10]
000000000079deb8	ldur	x11, [x25, #0x1e]
000000000079debc	stur	x11, [x10, #-0xa]
000000000079dec0	stur	q0, [x10, #-0x18]
000000000079dec4	ldrh	w10, [x25, #0xe]
000000000079dec8	tst	w28, w10
000000000079decc	b.eq	0x79dee8
000000000079ded0	ldr	w11, [x21, #0x8]
000000000079ded4	ldr	x10, [x19]
000000000079ded8	add	x12, x10, x9
000000000079dedc	stur	w11, [x12, #-0x8]
000000000079dee0	mov	w11, #0x8
000000000079dee4	b	0x79defc
; ... (truncated 197 instructions)
```

### `Avoid::processEventHori(Avoid::Router*, std::__1::set<Avoid::Node*, Avoid::CmpNodePos, std::__1::allocator<Avoid::Node*>>&, Avoid::SegmentListWrapper&, Avoid::Event*, unsigned int)`

- **符号原名**：`__ZN5AvoidL16processEventHoriEPNS_6RouterERNSt3__13setIPNS_4NodeENS_10CmpNodePosENS2_9allocatorIS5_EEEERNS_18SegmentListWrapperEPNS_5EventEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：373 行

```asm
0000000000771a04	stp	d11, d10, [sp, #-0x70]!
0000000000771a08	stp	d9, d8, [sp, #0x10]
0000000000771a0c	stp	x26, x25, [sp, #0x20]
0000000000771a10	stp	x24, x23, [sp, #0x30]
0000000000771a14	stp	x22, x21, [sp, #0x40]
0000000000771a18	stp	x20, x19, [sp, #0x50]
0000000000771a1c	stp	x29, x30, [sp, #0x60]
0000000000771a20	add	x29, sp, #0x60
0000000000771a24	sub	sp, sp, #0x1e0
0000000000771a28	mov	x20, x3
0000000000771a2c	mov	x19, x1
0000000000771a30	mov	x21, x0
0000000000771a34	ldr	x0, [x3, #0x8]
0000000000771a38	stur	x0, [x29, #-0x68]
0000000000771a3c	cmp	w4, #0x3
0000000000771a40	b.eq	0x771cf0
0000000000771a44	mov	x23, x4
0000000000771a48	mov	x22, x2
0000000000771a4c	cmp	w4, #0x2
0000000000771a50	b.eq	0x771a6c
0000000000771a54	cmp	w23, #0x1
0000000000771a58	b.ne	0x771f4c
0000000000771a5c	ldr	w8, [x20]
0000000000771a60	cmp	w8, #0x1
0000000000771a64	b.eq	0x771a78
0000000000771a68	b	0x771f4c
0000000000771a6c	ldr	w8, [x20]
0000000000771a70	cmp	w8, #0x3
0000000000771a74	b.ne	0x771b34
0000000000771a78	sub	x1, x29, #0x68
0000000000771a7c	sub	x2, x29, #0x68
0000000000771a80	mov	x0, x19
0000000000771a84	bl	__ZNSt3__16__treeIPN5Avoid4NodeENS1_10CmpNodePosENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000771a88	mov	x8, x0
0000000000771a8c	ldur	x0, [x29, #-0x68]
0000000000771a90	str	x8, [x0, #0x58]
0000000000771a94	ldr	x9, [x19]
0000000000771a98	cmp	x9, x8
0000000000771a9c	b.eq	0x771adc
0000000000771aa0	ldr	x10, [x8]
0000000000771aa4	cbz	x10, 0x771ab8
0000000000771aa8	mov	x9, x10
0000000000771aac	ldr	x10, [x10, #0x8]
0000000000771ab0	cbnz	x10, 0x771aa8
0000000000771ab4	b	0x771acc
0000000000771ab8	ldr	x9, [x8, #0x10]
0000000000771abc	ldr	x10, [x9]
0000000000771ac0	cmp	x10, x8
0000000000771ac4	mov	x8, x9
0000000000771ac8	b.eq	0x771ab8
0000000000771acc	ldr	x8, [x9, #0x20]
0000000000771ad0	str	x8, [x0, #0x48]
0000000000771ad4	str	x0, [x8, #0x50]
0000000000771ad8	ldr	x8, [x0, #0x58]
0000000000771adc	ldr	x10, [x8, #0x8]
0000000000771ae0	cbz	x10, 0x771af4
0000000000771ae4	mov	x9, x10
0000000000771ae8	ldr	x10, [x10]
0000000000771aec	cbnz	x10, 0x771ae4
0000000000771af0	b	0x771b08
0000000000771af4	ldr	x9, [x8, #0x10]
0000000000771af8	ldr	x10, [x9]
0000000000771afc	cmp	x10, x8
0000000000771b00	mov	x8, x9
0000000000771b04	b.ne	0x771af4
0000000000771b08	add	x8, x19, #0x8
0000000000771b0c	cmp	x9, x8
0000000000771b10	b.eq	0x771b20
0000000000771b14	ldr	x8, [x9, #0x20]
0000000000771b18	str	x8, [x0, #0x50]
0000000000771b1c	str	x0, [x8, #0x48]
0000000000771b20	cmp	w23, #0x3
0000000000771b24	b.eq	0x771cf0
0000000000771b28	cmp	w23, #0x2
0000000000771b2c	b.ne	0x771f4c
0000000000771b30	ldr	w8, [x20]
0000000000771b34	cmp	w8, #0x5
0000000000771b38	b.eq	0x771b4c
0000000000771b3c	cmp	w8, #0x3
0000000000771b40	b.eq	0x771d04
0000000000771b44	cmp	w8, #0x1
0000000000771b48	b.ne	0x771ee4
0000000000771b4c	cmp	w8, #0x1
0000000000771b50	mov	w8, #0x38
0000000000771b54	mov	w9, #0x28
0000000000771b58	csel	x8, x9, x8, eq
0000000000771b5c	ldr	d8, [x0, x8]
0000000000771b60	ldr	d10, [x0, #0x30]
0000000000771b64	ldr	d9, [x0, #0x40]
0000000000771b68	sub	x2, x29, #0x70
0000000000771b6c	sub	x3, x29, #0x78
0000000000771b70	sub	x4, x29, #0x80
0000000000771b74	sub	x5, x29, #0x88
0000000000771b78	mov	w1, #0x1
0000000000771b7c	fmov	d0, d8
0000000000771b80	bl	__ZN5Avoid4Node27findFirstPointAboveAndBelowEmdRdS1_S1_S1_
0000000000771b84	ldp	d0, d1, [x29, #-0x88]
0000000000771b88	ldur	d2, [x29, #-0x70]
0000000000771b8c	fcmp	d1, d0
0000000000771b90	b.ge	0x771df4
0000000000771b94	fcmp	d1, d2
0000000000771b98	fccmp	d1, d10, #0x8, gt
0000000000771b9c	b.lt	0x771c40
0000000000771ba0	stp	d2, d1, [sp, #0xf0]
0000000000771ba4	str	d8, [sp, #0x100]
0000000000771ba8	strb	wzr, [sp, #0x108]
0000000000771bac	add	x25, sp, #0xf0
0000000000771bb0	add	x8, x25, #0x28
0000000000771bb4	stp	x8, xzr, [sp, #0x110]
0000000000771bb8	add	x8, x25, #0x40
0000000000771bbc	stp	xzr, xzr, [sp, #0x130]
0000000000771bc0	stp	xzr, x8, [sp, #0x120]
0000000000771bc4	add	x1, sp, #0xf0
0000000000771bc8	mov	x0, x22
0000000000771bcc	bl	__ZN5Avoid18SegmentListWrapper6insertENS_11LineSegmentE
0000000000771bd0	mov	x23, x0
0000000000771bd4	add	x24, x25, #0x20
0000000000771bd8	add	x0, x25, #0x38
0000000000771bdc	ldr	x1, [sp, #0x130]
0000000000771be0	bl	__ZNSt3__16__treeIN5Avoid10PosVertInfENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000771be4	ldr	x1, [sp, #0x118]
0000000000771be8	mov	x0, x24
0000000000771bec	bl	__ZNSt3__16__treeIPN5Avoid7VertInfENS1_10CmpVertInfENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000771bf0	mov	w0, #0x108
0000000000771bf4	bl	0x889298 ; symbol stub for: __Znwm
0000000000771bf8	mov	x24, x0
0000000000771bfc	sub	x0, x29, #0xf8
0000000000771c00	fmov	d0, d8
0000000000771c04	fmov	d1, d10
0000000000771c08	bl	__ZN5Avoid5PointC1Edd
0000000000771c0c	adrp	x2, 641 ; 0x9f2000
0000000000771c10	add	x2, x2, #0xa50
0000000000771c14	sub	x3, x29, #0xf8
0000000000771c18	mov	x0, x24
0000000000771c1c	mov	x1, x21
0000000000771c20	mov	w4, #0x1
0000000000771c24	bl	__ZN5Avoid7VertInfC1EPNS_6RouterERKNS_6VertIDERKNS_5PointEb
0000000000771c28	stur	x24, [x29, #-0xe0]
0000000000771c2c	add	x0, x23, #0x20
0000000000771c30	sub	x1, x29, #0xe0
0000000000771c34	sub	x2, x29, #0xe0
0000000000771c38	bl	__ZNSt3__16__treeIPN5Avoid7VertInfENS1_10CmpVertInfENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000771c3c	ldur	d0, [x29, #-0x88]
0000000000771c40	ldur	d1, [x29, #-0x78]
0000000000771c44	fcmp	d0, d1
0000000000771c48	b.pl	0x771ee4
0000000000771c4c	fcmp	d0, d9
0000000000771c50	b.hi	0x771ee4
0000000000771c54	stp	d0, d1, [sp, #0xa0]
0000000000771c58	str	d8, [sp, #0xb0]
0000000000771c5c	strb	wzr, [sp, #0xb8]
0000000000771c60	add	x24, sp, #0xa0
0000000000771c64	add	x8, x24, #0x28
0000000000771c68	stp	x8, xzr, [sp, #0xc0]
0000000000771c6c	add	x8, x24, #0x40
0000000000771c70	stp	xzr, xzr, [sp, #0xe0]
0000000000771c74	stp	xzr, x8, [sp, #0xd0]
0000000000771c78	add	x1, sp, #0xa0
0000000000771c7c	mov	x0, x22
0000000000771c80	bl	__ZN5Avoid18SegmentListWrapper6insertENS_11LineSegmentE
0000000000771c84	mov	x22, x0
0000000000771c88	add	x23, x24, #0x20
0000000000771c8c	add	x0, x24, #0x38
0000000000771c90	ldr	x1, [sp, #0xe0]
0000000000771c94	bl	__ZNSt3__16__treeIN5Avoid10PosVertInfENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000771c98	ldr	x1, [sp, #0xc8]
0000000000771c9c	mov	x0, x23
0000000000771ca0	bl	__ZNSt3__16__treeIPN5Avoid7VertInfENS1_10CmpVertInfENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000771ca4	mov	w0, #0x108
0000000000771ca8	bl	0x889298 ; symbol stub for: __Znwm
0000000000771cac	mov	x23, x0
0000000000771cb0	sub	x0, x29, #0xf8
0000000000771cb4	fmov	d0, d8
0000000000771cb8	fmov	d1, d9
0000000000771cbc	bl	__ZN5Avoid5PointC1Edd
0000000000771cc0	adrp	x2, 641 ; 0x9f2000
0000000000771cc4	add	x2, x2, #0xa50
0000000000771cc8	sub	x3, x29, #0xf8
0000000000771ccc	mov	x0, x23
0000000000771cd0	mov	x1, x21
0000000000771cd4	mov	w4, #0x1
0000000000771cd8	bl	__ZN5Avoid7VertInfC1EPNS_6RouterERKNS_6VertIDERKNS_5PointEb
0000000000771cdc	stur	x23, [x29, #-0xe0]
0000000000771ce0	add	x0, x22, #0x20
0000000000771ce4	sub	x1, x29, #0xe0
0000000000771ce8	sub	x2, x29, #0xe0
0000000000771cec	b	0x771ee0
0000000000771cf0	ldr	w8, [x20]
0000000000771cf4	cmp	w8, #0x5
0000000000771cf8	b.ne	0x771f4c
0000000000771cfc	mov	w8, #0x0
0000000000771d00	b	0x771ef8
0000000000771d04	ldr	x8, [x20, #0x8]
0000000000771d08	ldr	x23, [x8, #0x10]
0000000000771d0c	mov	w1, #0x1
0000000000771d10	bl	__ZN5Avoid4Node15firstPointAboveEm
0000000000771d14	fmov	d9, d0
0000000000771d18	ldur	x0, [x29, #-0x68]
0000000000771d1c	mov	w1, #0x1
0000000000771d20	bl	__ZN5Avoid4Node15firstPointBelowEm
0000000000771d24	fmov	d8, d0
0000000000771d28	ldr	w8, [x23, #0xc8]
0000000000771d2c	tbz	w8, #0x0, 0x771d90
0000000000771d30	ldr	d0, [x23, #0x18]
0000000000771d34	fcmp	d9, d0
0000000000771d38	b.pl	0x771d90
0000000000771d3c	stp	d9, d0, [sp, #0x50]
0000000000771d40	ldr	d0, [x20, #0x10]
0000000000771d44	str	d0, [sp, #0x60]
0000000000771d48	strb	wzr, [sp, #0x68]
0000000000771d4c	add	x24, sp, #0x50
0000000000771d50	add	x8, x24, #0x28
0000000000771d54	stp	x8, xzr, [sp, #0x70]
0000000000771d58	add	x8, x24, #0x40
0000000000771d5c	stp	xzr, xzr, [sp, #0x90]
0000000000771d60	stp	xzr, x8, [sp, #0x80]
0000000000771d64	add	x1, sp, #0x50
0000000000771d68	mov	x0, x22
0000000000771d6c	bl	__ZN5Avoid18SegmentListWrapper6insertENS_11LineSegmentE
0000000000771d70	add	x21, x24, #0x20
0000000000771d74	add	x0, x24, #0x38
0000000000771d78	ldr	x1, [sp, #0x90]
0000000000771d7c	bl	__ZNSt3__16__treeIN5Avoid10PosVertInfENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000771d80	ldr	x1, [sp, #0x78]
0000000000771d84	mov	x0, x21
0000000000771d88	bl	__ZNSt3__16__treeIPN5Avoid7VertInfENS1_10CmpVertInfENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000771d8c	ldr	w8, [x23, #0xc8]
0000000000771d90	tbz	w8, #0x1, 0x771ee4
0000000000771d94	ldr	d0, [x23, #0x18]
0000000000771d98	fcmp	d0, d8
0000000000771d9c	b.pl	0x771ee4
0000000000771da0	stp	d0, d8, [sp]
0000000000771da4	ldr	d0, [x20, #0x10]
0000000000771da8	str	d0, [sp, #0x10]
0000000000771dac	strb	wzr, [sp, #0x18]
0000000000771db0	mov	x23, sp
0000000000771db4	add	x8, x23, #0x28
0000000000771db8	stp	x8, xzr, [sp, #0x20]
0000000000771dbc	add	x8, x23, #0x40
0000000000771dc0	stp	xzr, xzr, [sp, #0x40]
0000000000771dc4	stp	xzr, x8, [sp, #0x30]
0000000000771dc8	mov	x1, sp
0000000000771dcc	mov	x0, x22
0000000000771dd0	bl	__ZN5Avoid18SegmentListWrapper6insertENS_11LineSegmentE
0000000000771dd4	add	x21, x23, #0x20
0000000000771dd8	add	x0, x23, #0x38
0000000000771ddc	ldr	x1, [sp, #0x40]
0000000000771de0	bl	__ZNSt3__16__treeIN5Avoid10PosVertInfENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000771de4	ldr	x1, [sp, #0x28]
0000000000771de8	mov	x0, x21
; ... (truncated 123 instructions)
```

### `Avoid::LineSegment::generateVisibilityEdgesFromBreakpointSet(Avoid::Router*, unsigned long)`

- **符号原名**：`__ZN5Avoid11LineSegment40generateVisibilityEdgesFromBreakpointSetEPNS_6RouterEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：351 行

```asm
0000000000772018	sub	sp, sp, #0xa0
000000000077201c	stp	d9, d8, [sp, #0x30]
0000000000772020	stp	x28, x27, [sp, #0x40]
0000000000772024	stp	x26, x25, [sp, #0x50]
0000000000772028	stp	x24, x23, [sp, #0x60]
000000000077202c	stp	x22, x21, [sp, #0x70]
0000000000772030	stp	x20, x19, [sp, #0x80]
0000000000772034	stp	x29, x30, [sp, #0x90]
0000000000772038	add	x29, sp, #0x90
000000000077203c	mov	x19, x2
0000000000772040	mov	x22, x1
0000000000772044	mov	x21, x0
0000000000772048	add	x20, x0, #0x38
000000000077204c	ldr	x8, [x0, #0x48]
0000000000772050	cbz	x8, 0x77206c
0000000000772054	ldr	x9, [x21, #0x38]
0000000000772058	ldr	d1, [x9, #0x20]
000000000077205c	ldr	d0, [x21]
0000000000772060	fcmp	d1, d0
0000000000772064	b.gt	0x772070
0000000000772068	b	0x772090
000000000077206c	ldr	d0, [x21]
0000000000772070	mov	x9, #-0x10000000000001
0000000000772074	fmov	d1, x9
0000000000772078	fcmp	d0, d1
000000000077207c	b.ne	0x7720d4
0000000000772080	ldr	x9, [x21, #0x38]
0000000000772084	ldr	d0, [x9, #0x20]
0000000000772088	str	d0, [x21]
000000000077208c	cbz	x8, 0x772144
0000000000772090	mov	x9, x21
0000000000772094	ldr	x10, [x9, #0x40]!
0000000000772098	cbz	x10, 0x7720ac
000000000077209c	mov	x8, x10
00000000007720a0	ldr	x10, [x10, #0x8]
00000000007720a4	cbnz	x10, 0x77209c
00000000007720a8	b	0x7720c0
00000000007720ac	ldr	x8, [x9, #0x10]
00000000007720b0	ldr	x10, [x8]
00000000007720b4	cmp	x10, x9
00000000007720b8	mov	x9, x8
00000000007720bc	b.eq	0x7720ac
00000000007720c0	ldr	d1, [x8, #0x20]
00000000007720c4	ldr	d0, [x21, #0x8]
00000000007720c8	fcmp	d1, d0
00000000007720cc	b.mi	0x772148
00000000007720d0	b	0x7721fc
00000000007720d4	ldr	d0, [x21, #0x10]
00000000007720d8	add	x0, sp, #0x18
00000000007720dc	fmov	d1, d0
00000000007720e0	bl	__ZN5Avoid5PointC1Edd
00000000007720e4	ldr	d8, [x21]
00000000007720e8	add	x0, sp, #0x18
00000000007720ec	mov	x1, x19
00000000007720f0	bl	__ZN5Avoid5PointixEm
00000000007720f4	str	d8, [x0]
00000000007720f8	mov	w0, #0x108
00000000007720fc	bl	0x889298 ; symbol stub for: __Znwm
0000000000772100	mov	x23, x0
0000000000772104	adrp	x2, 640 ; 0x9f2000
0000000000772108	add	x2, x2, #0xa48
000000000077210c	add	x3, sp, #0x18
0000000000772110	mov	x1, x22
0000000000772114	mov	w4, #0x1
0000000000772118	bl	__ZN5Avoid7VertInfC1EPNS_6RouterERKNS_6VertIDERKNS_5PointEb
000000000077211c	ldr	d0, [x21]
0000000000772120	str	d0, [sp]
0000000000772124	str	x23, [sp, #0x8]
0000000000772128	str	wzr, [sp, #0x10]
000000000077212c	mov	x1, sp
0000000000772130	mov	x2, sp
0000000000772134	mov	x0, x20
0000000000772138	bl	__ZNSt3__16__treeIN5Avoid10PosVertInfENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000077213c	ldr	x8, [x21, #0x48]
0000000000772140	cbnz	x8, 0x772090
0000000000772144	ldr	d0, [x21, #0x8]
0000000000772148	mov	x8, #0x7fefffffffffffff
000000000077214c	fmov	d1, x8
0000000000772150	fcmp	d0, d1
0000000000772154	b.ne	0x772194
0000000000772158	mov	x9, x21
000000000077215c	ldr	x10, [x9, #0x40]!
0000000000772160	cbz	x10, 0x772174
0000000000772164	mov	x8, x10
0000000000772168	ldr	x10, [x10, #0x8]
000000000077216c	cbnz	x10, 0x772164
0000000000772170	b	0x772188
0000000000772174	ldr	x8, [x9, #0x10]
0000000000772178	ldr	x10, [x8]
000000000077217c	cmp	x10, x9
0000000000772180	mov	x9, x8
0000000000772184	b.eq	0x772174
0000000000772188	ldr	d0, [x8, #0x20]
000000000077218c	str	d0, [x21, #0x8]
0000000000772190	b	0x7721fc
0000000000772194	ldr	d0, [x21, #0x10]
0000000000772198	add	x0, sp, #0x18
000000000077219c	fmov	d1, d0
00000000007721a0	bl	__ZN5Avoid5PointC1Edd
00000000007721a4	ldr	d8, [x21, #0x8]
00000000007721a8	add	x0, sp, #0x18
00000000007721ac	mov	x1, x19
00000000007721b0	bl	__ZN5Avoid5PointixEm
00000000007721b4	str	d8, [x0]
00000000007721b8	mov	w0, #0x108
00000000007721bc	bl	0x889298 ; symbol stub for: __Znwm
00000000007721c0	mov	x23, x0
00000000007721c4	adrp	x2, 640 ; 0x9f2000
00000000007721c8	add	x2, x2, #0xa48
00000000007721cc	add	x3, sp, #0x18
00000000007721d0	mov	x1, x22
00000000007721d4	mov	w4, #0x1
00000000007721d8	bl	__ZN5Avoid7VertInfC1EPNS_6RouterERKNS_6VertIDERKNS_5PointEb
00000000007721dc	ldr	d0, [x21, #0x8]
00000000007721e0	str	d0, [sp]
00000000007721e4	str	x23, [sp, #0x8]
00000000007721e8	str	wzr, [sp, #0x10]
00000000007721ec	mov	x1, sp
00000000007721f0	mov	x2, sp
00000000007721f4	mov	x0, x20
00000000007721f8	bl	__ZNSt3__16__treeIN5Avoid10PosVertInfENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000007721fc	mov	x0, x21
0000000000772200	mov	x1, x19
0000000000772204	bl	__ZN5Avoid11LineSegment27setLongRangeVisibilityFlagsEm
0000000000772208	ldr	x25, [x21, #0x38]
000000000077220c	add	x22, x21, #0x40
0000000000772210	cmp	x25, x22
0000000000772214	b.eq	0x772544
0000000000772218	adrp	x8, 507 ; 0x96d000
000000000077221c	add	x8, x8, #0x77e
0000000000772220	ldrh	w23, [x8]
0000000000772224	mov	x24, x25
0000000000772228	mov	x26, x24
000000000077222c	ldr	x8, [x26, #0x28]!
0000000000772230	add	x0, x8, #0x10
0000000000772234	mov	x1, x19
0000000000772238	bl	__ZN5Avoid5PointixEm
000000000077223c	ldr	d8, [x0]
0000000000772240	ldr	x8, [x25, #0x28]
0000000000772244	add	x0, x8, #0x10
0000000000772248	mov	x1, x19
000000000077224c	bl	__ZN5Avoid5PointixEm
0000000000772250	ldr	d0, [x0]
0000000000772254	fcmp	d8, d0
0000000000772258	b.eq	0x7724d4
000000000077225c	mov	x27, x24
0000000000772260	ldr	x8, [x25, #0x28]
0000000000772264	ldrh	w8, [x8, #0xe]
0000000000772268	tst	w23, w8
000000000077226c	b.eq	0x7723ec
0000000000772270	ldr	x8, [x26]
0000000000772274	ldrh	w8, [x8, #0xe]
0000000000772278	tst	w8, w23
000000000077227c	b.eq	0x7723ec
0000000000772280	ldr	x8, [x27, #0x28]
0000000000772284	ldrh	w8, [x8, #0xe]
0000000000772288	mov	x28, x27
000000000077228c	tst	w8, w23
0000000000772290	b.eq	0x7722e4
0000000000772294	ldr	x8, [x20]
0000000000772298	mov	x9, x27
000000000077229c	cmp	x9, x8
00000000007722a0	b.eq	0x77233c
00000000007722a4	ldr	x10, [x9]
00000000007722a8	cbz	x10, 0x7722bc
00000000007722ac	mov	x28, x10
00000000007722b0	ldr	x10, [x10, #0x8]
00000000007722b4	cbnz	x10, 0x7722ac
00000000007722b8	b	0x7722d0
00000000007722bc	ldr	x28, [x9, #0x10]
00000000007722c0	ldr	x10, [x28]
00000000007722c4	cmp	x10, x9
00000000007722c8	mov	x9, x28
00000000007722cc	b.eq	0x7722bc
00000000007722d0	ldr	x9, [x28, #0x28]
00000000007722d4	ldrh	w10, [x9, #0xe]
00000000007722d8	mov	x9, x28
00000000007722dc	tst	w10, w23
00000000007722e0	b.ne	0x77229c
00000000007722e4	ldrb	w8, [x25, #0x30]
00000000007722e8	tbz	w8, #0x1, 0x77233c
00000000007722ec	mov	w0, #0x70
00000000007722f0	bl	0x889298 ; symbol stub for: __Znwm
00000000007722f4	mov	x21, x0
00000000007722f8	ldr	x1, [x28, #0x28]
00000000007722fc	ldr	x2, [x25, #0x28]
0000000000772300	mov	w3, #0x1
0000000000772304	bl	__ZN5Avoid7EdgeInfC1EPNS_7VertInfES2_b
0000000000772308	ldr	x8, [x25, #0x28]
000000000077230c	add	x0, x8, #0x10
0000000000772310	mov	x1, x19
0000000000772314	bl	__ZN5Avoid5PointixEm
0000000000772318	ldr	d8, [x0]
000000000077231c	ldr	x8, [x28, #0x28]
0000000000772320	add	x0, x8, #0x10
0000000000772324	mov	x1, x19
0000000000772328	bl	__ZN5Avoid5PointixEm
000000000077232c	ldr	d0, [x0]
0000000000772330	fsub	d0, d8, d0
0000000000772334	mov	x0, x21
0000000000772338	bl	__ZN5Avoid7EdgeInf7setDistEd
000000000077233c	cmp	x25, x22
0000000000772340	b.eq	0x7723ec
0000000000772344	mov	x28, x25
0000000000772348	ldr	x8, [x28, #0x28]
000000000077234c	ldrh	w8, [x8, #0xe]
0000000000772350	tst	w8, w23
0000000000772354	b.eq	0x772394
0000000000772358	ldr	x9, [x28, #0x8]
000000000077235c	cbz	x9, 0x772370
0000000000772360	mov	x8, x9
0000000000772364	ldr	x9, [x9]
0000000000772368	cbnz	x9, 0x772360
000000000077236c	b	0x772384
0000000000772370	ldr	x8, [x28, #0x10]
0000000000772374	ldr	x9, [x8]
0000000000772378	cmp	x9, x28
000000000077237c	mov	x28, x8
0000000000772380	b.ne	0x772370
0000000000772384	mov	x28, x8
0000000000772388	cmp	x8, x22
000000000077238c	b.ne	0x772348
0000000000772390	b	0x7723ec
0000000000772394	ldrb	w8, [x27, #0x30]
0000000000772398	tbz	w8, #0x0, 0x7723ec
000000000077239c	mov	w0, #0x70
00000000007723a0	bl	0x889298 ; symbol stub for: __Znwm
00000000007723a4	mov	x21, x0
00000000007723a8	ldr	x1, [x26]
00000000007723ac	ldr	x2, [x28, #0x28]
00000000007723b0	mov	w3, #0x1
00000000007723b4	bl	__ZN5Avoid7EdgeInfC1EPNS_7VertInfES2_b
00000000007723b8	ldr	x8, [x28, #0x28]
00000000007723bc	add	x0, x8, #0x10
00000000007723c0	mov	x1, x19
00000000007723c4	bl	__ZN5Avoid5PointixEm
00000000007723c8	ldr	d8, [x0]
00000000007723cc	ldr	x8, [x26]
00000000007723d0	add	x0, x8, #0x10
00000000007723d4	mov	x1, x19
00000000007723d8	bl	__ZN5Avoid5PointixEm
00000000007723dc	ldr	d0, [x0]
00000000007723e0	fsub	d0, d8, d0
00000000007723e4	mov	x0, x21
00000000007723e8	bl	__ZN5Avoid7EdgeInf7setDistEd
00000000007723ec	ldr	x8, [x26]
00000000007723f0	ldrh	w8, [x8, #0xe]
00000000007723f4	tst	w8, w23
00000000007723f8	b.eq	0x772404
00000000007723fc	ldrb	w8, [x27, #0x30]
; ... (truncated 101 instructions)
```

### `Avoid::Router::outputDiagramSVG(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::list<Avoid::LineRep, std::__1::allocator<Avoid::LineRep>>*)`

- **符号原名**：`__ZN5Avoid6Router16outputDiagramSVGENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPNS1_4listINS_7LineRepENS5_IS9_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：344 行

```asm
0000000000798598	sub	sp, sp, #0x130
000000000079859c	stp	d11, d10, [sp, #0xb0]
00000000007985a0	stp	d9, d8, [sp, #0xc0]
00000000007985a4	stp	x28, x27, [sp, #0xd0]
00000000007985a8	stp	x26, x25, [sp, #0xe0]
00000000007985ac	stp	x24, x23, [sp, #0xf0]
00000000007985b0	stp	x22, x21, [sp, #0x100]
00000000007985b4	stp	x20, x19, [sp, #0x110]
00000000007985b8	stp	x29, x30, [sp, #0x120]
00000000007985bc	add	x29, sp, #0x120
00000000007985c0	mov	x22, x2
00000000007985c4	mov	x21, x0
00000000007985c8	stp	xzr, xzr, [sp, #0x90]
00000000007985cc	str	xzr, [sp, #0xa0]
00000000007985d0	ldrsb	w8, [x1, #0x17]
00000000007985d4	tbnz	w8, #0x1f, 0x7985ec
00000000007985d8	and	x8, x8, #0xff
00000000007985dc	cbz	x8, 0x7985f4
00000000007985e0	add	x0, sp, #0x90
00000000007985e4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000007985e8	b	0x798604
00000000007985ec	ldr	x8, [x1, #0x8]
00000000007985f0	cbnz	x8, 0x7985e0
00000000007985f4	adrp	x1, 442 ; 0x952000
00000000007985f8	add	x1, x1, #0x7fa ; literal pool for: "libavoid-diagram"
00000000007985fc	add	x0, sp, #0x90
0000000000798600	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000798604	adrp	x1, 441 ; 0x951000
0000000000798608	add	x1, x1, #0xc6c ; literal pool for: ".svg"
000000000079860c	add	x19, sp, #0x90
0000000000798610	add	x0, sp, #0x90
0000000000798614	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000798618	ldrsb	w8, [sp, #0xa7]
000000000079861c	ldr	x9, [sp, #0x90]
0000000000798620	cmp	w8, #0x0
0000000000798624	csel	x0, x9, x19, lt
0000000000798628	adrp	x1, 389 ; 0x91d000
000000000079862c	add	x1, x1, #0x3e8 ; literal pool for: "w"
0000000000798630	bl	0x889538 ; symbol stub for: _fopen
0000000000798634	mov	x20, x0
0000000000798638	cbz	x0, 0x798a50
000000000079863c	add	x0, x21, #0xc8
0000000000798640	bl	__ZN5Avoid11VertInfList10connsBeginEv
0000000000798644	mov	x8, x0
0000000000798648	str	x22, [sp, #0x30]
000000000079864c	cbz	x0, 0x7986d8
0000000000798650	adrp	x9, 469 ; 0x96d000
0000000000798654	ldr	d0, [x9, #0x4c8]
0000000000798658	adrp	x9, 469 ; 0x96d000
000000000079865c	ldr	d5, [x9, #0x4c0]
0000000000798660	fmov	d3, d5
0000000000798664	fmov	d4, d5
0000000000798668	fmov	d1, d0
000000000079866c	fmov	d2, d0
0000000000798670	ldp	d6, d7, [x8, #0x10]
0000000000798674	fmin	d6, d6, d5
0000000000798678	fmax	d6, d6, d0
000000000079867c	fmin	d7, d7, d5
0000000000798680	fmax	d7, d7, d0
0000000000798684	fcmp	d6, d3
0000000000798688	fccmp	d6, d0, #0x4, mi
000000000079868c	fcsel	d3, d6, d3, gt
0000000000798690	fcmp	d1, d6
0000000000798694	fccmp	d6, d5, #0x0, mi
0000000000798698	fcsel	d1, d6, d1, mi
000000000079869c	fcmp	d7, d4
00000000007986a0	fccmp	d7, d0, #0x4, mi
00000000007986a4	fcsel	d4, d7, d4, gt
00000000007986a8	fcmp	d2, d7
00000000007986ac	fccmp	d7, d5, #0x0, mi
00000000007986b0	fcsel	d2, d7, d2, mi
00000000007986b4	ldr	x8, [x8, #0x30]
00000000007986b8	cbnz	x8, 0x798670
00000000007986bc	fmov	d0, #-8.00000000
00000000007986c0	fadd	d9, d3, d0
00000000007986c4	fadd	d8, d4, d0
00000000007986c8	fmov	d0, #8.00000000
00000000007986cc	fadd	d11, d1, d0
00000000007986d0	fadd	d10, d2, d0
00000000007986d4	b	0x7986f0
00000000007986d8	adrp	x8, 469 ; 0x96d000
00000000007986dc	ldr	d8, [x8, #0x718]
00000000007986e0	adrp	x8, 469 ; 0x96d000
00000000007986e4	ldr	d10, [x8, #0x720]
00000000007986e8	fmov	d11, d10
00000000007986ec	fmov	d9, d8
00000000007986f0	adrp	x0, 441 ; 0x951000
00000000007986f4	add	x0, x0, #0xc71 ; literal pool for: "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
00000000007986f8	mov	w1, #0x27
00000000007986fc	mov	w2, #0x1
0000000000798700	mov	x3, x20
0000000000798704	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000798708	fsub	d0, d11, d9
000000000079870c	fsub	d1, d10, d8
0000000000798710	stp	d0, d1, [sp, #0x10]
0000000000798714	stp	d9, d8, [sp]
0000000000798718	adrp	x1, 441 ; 0x951000
000000000079871c	add	x1, x1, #0xc99 ; literal pool for: "<svg xmlns:inkscape=\"http://www.inkscape.org/namespaces/inkscape\" xmlns=\"http://www.w3.org/2000/svg\" width=\"100%%\" height=\"100%%\" viewBox=\"%g %g %g %g\">\n"
0000000000798720	mov	x0, x20
0000000000798724	bl	0x889544 ; symbol stub for: _fprintf
0000000000798728	adrp	x0, 442 ; 0x952000
000000000079872c	add	x0, x0, #0x80b ; literal pool for: "<g inkscape:groupmode=\"layer\" inkscape:label=\"ShapesRect\">\n"
0000000000798730	mov	w1, #0x3b
0000000000798734	mov	w2, #0x1
0000000000798738	mov	x3, x20
000000000079873c	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000798740	add	x19, x21, #0x8
0000000000798744	ldr	x26, [x21, #0x10]
0000000000798748	cmp	x26, x19
000000000079874c	b.eq	0x7987d8
0000000000798750	adrp	x22, 576 ; 0x9d8000
0000000000798754	add	x22, x22, #0xa10
0000000000798758	adrp	x23, 576 ; 0x9d8000
000000000079875c	add	x23, x23, #0x410
0000000000798760	adrp	x24, 442 ; 0x952000
0000000000798764	add	x24, x24, #0x847 ; literal pool for: "<rect id=\"rect-%u\" x=\"%g\" y=\"%g\" width=\"%g\" height=\"%g\" style=\"stroke-width: 1px; stroke: black; fill: grey; stroke-opacity: 0.5; fill-opacity: 0.4;\" />\n"
0000000000798768	ldr	x25, [x26, #0x10]
000000000079876c	cbz	x25, 0x7987cc
0000000000798770	mov	x0, x25
0000000000798774	mov	x1, x22
0000000000798778	mov	x2, x23
000000000079877c	mov	x3, #0x0
0000000000798780	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000798784	cbz	x0, 0x7987cc
0000000000798788	mov	x0, x25
000000000079878c	bl	__ZNK5Avoid8Obstacle7polygonEv
0000000000798790	add	x8, sp, #0x38
0000000000798794	movi	d0, #0000000000000000
0000000000798798	bl	__ZNK5Avoid16PolygonInterface17offsetBoundingBoxEd
000000000079879c	mov	x0, x25
00000000007987a0	bl	__ZNK5Avoid8Obstacle2idEv
00000000007987a4	ldp	d0, d1, [sp, #0x38]
00000000007987a8	ldp	d2, d3, [sp, #0x50]
00000000007987ac	fsub	d2, d2, d0
00000000007987b0	fsub	d3, d3, d1
00000000007987b4	stp	d2, d3, [sp, #0x18]
00000000007987b8	stp	d0, d1, [sp, #0x8]
00000000007987bc	str	x0, [sp]
00000000007987c0	mov	x0, x20
00000000007987c4	mov	x1, x24
00000000007987c8	bl	0x889544 ; symbol stub for: _fprintf
00000000007987cc	ldr	x26, [x26, #0x8]
00000000007987d0	cmp	x26, x19
00000000007987d4	b.ne	0x798768
00000000007987d8	adrp	x0, 442 ; 0x952000
00000000007987dc	add	x0, x0, #0x12e ; literal pool for: "</g>\n"
00000000007987e0	mov	w1, #0x5
00000000007987e4	mov	w2, #0x1
00000000007987e8	mov	x3, x20
00000000007987ec	bl	0x8895b0 ; symbol stub for: _fwrite
00000000007987f0	adrp	x0, 442 ; 0x952000
00000000007987f4	add	x0, x0, #0x6dc ; literal pool for: "<g inkscape:groupmode=\"layer\" inkscape:label=\"DisplayConnectors\">\n"
00000000007987f8	mov	w1, #0x42
00000000007987fc	mov	w2, #0x1
0000000000798800	mov	x3, x20
0000000000798804	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000798808	add	x26, x21, #0x20
000000000079880c	ldr	x27, [x21, #0x28]
0000000000798810	cmp	x27, x26
0000000000798814	b.eq	0x7989a4
0000000000798818	add	x8, sp, #0x38
000000000079881c	add	x21, x8, #0x10
0000000000798820	add	x22, x8, #0x28
0000000000798824	add	x23, x8, #0x40
0000000000798828	adrp	x8, 576 ; 0x9d8000
000000000079882c	add	x8, x8, #0x580
0000000000798830	add	x19, x8, #0x10
0000000000798834	adrp	x25, 442 ; 0x952000
0000000000798838	add	x25, x25, #0x5ea ; literal pool for: "L %g %g "
000000000079883c	ldr	x28, [x27, #0x10]
0000000000798840	mov	x0, x28
0000000000798844	bl	__ZN5Avoid7ConnRef12displayRouteEv
0000000000798848	mov	x24, x0
000000000079884c	str	x19, [sp, #0x38]
0000000000798850	ldr	w8, [x0, #0x8]
0000000000798854	str	w8, [sp, #0x40]
0000000000798858	stp	xzr, xzr, [x21, #0x8]
000000000079885c	str	xzr, [x21]
0000000000798860	ldp	x1, x2, [x0, #0x10]
0000000000798864	sub	x8, x2, x1
0000000000798868	asr	x8, x8, #3
000000000079886c	mov	x9, #-0x5555555555555556
0000000000798870	movk	x9, #0xaaab
0000000000798874	mul	x3, x8, x9
0000000000798878	mov	x0, x21
000000000079887c	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000798880	stp	xzr, xzr, [x22, #0x8]
0000000000798884	str	xzr, [x22]
0000000000798888	ldp	x1, x2, [x24, #0x28]
000000000079888c	sub	x3, x2, x1
0000000000798890	mov	x0, x22
0000000000798894	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE16__init_with_sizeB8ue170006IPcS5_EEvT_T0_m
0000000000798898	stp	xzr, xzr, [x23, #0x8]
000000000079889c	str	xzr, [x23]
00000000007988a0	ldp	x1, x2, [x24, #0x40]
00000000007988a4	sub	x8, x2, x1
00000000007988a8	asr	x3, x8, #5
00000000007988ac	mov	x0, x23
00000000007988b0	bl	__ZNSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
00000000007988b4	add	x0, sp, #0x38
00000000007988b8	bl	__ZNK5Avoid7Polygon5emptyEv
00000000007988bc	tbnz	w0, #0x0, 0x798958
00000000007988c0	mov	x0, x28
00000000007988c4	bl	__ZNK5Avoid7ConnRef2idEv
00000000007988c8	ldr	x8, [sp, #0x48]
00000000007988cc	ldp	d0, d1, [x8]
00000000007988d0	stp	d0, d1, [sp, #0x8]
00000000007988d4	str	x0, [sp]
00000000007988d8	mov	x0, x20
00000000007988dc	adrp	x1, 442 ; 0x952000
00000000007988e0	add	x1, x1, #0x71f ; literal pool for: "<path id=\"disp-%u\" d=\"M %g %g "
00000000007988e4	bl	0x889544 ; symbol stub for: _fprintf
00000000007988e8	mov	x24, #0x0
00000000007988ec	mov	w28, #0x1
00000000007988f0	add	x0, sp, #0x38
00000000007988f4	bl	__ZNK5Avoid7Polygon4sizeEv
00000000007988f8	cmp	x28, x0
00000000007988fc	b.hs	0x798928
0000000000798900	ldr	x8, [sp, #0x48]
0000000000798904	add	x8, x8, x24
0000000000798908	ldp	d0, d1, [x8, #0x18]
000000000079890c	stp	d0, d1, [sp]
0000000000798910	mov	x0, x20
0000000000798914	mov	x1, x25
0000000000798918	bl	0x889544 ; symbol stub for: _fprintf
000000000079891c	add	x28, x28, #0x1
0000000000798920	add	x24, x24, #0x18
0000000000798924	b	0x7988f0
0000000000798928	adrp	x0, 395 ; 0x923000
000000000079892c	add	x0, x0, #0xa33 ; literal pool for: "\" "
0000000000798930	mov	w1, #0x2
0000000000798934	mov	w2, #0x1
0000000000798938	mov	x3, x20
000000000079893c	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000798940	adrp	x0, 442 ; 0x952000
0000000000798944	add	x0, x0, #0x60c ; literal pool for: "style=\"fill: none; stroke: black; stroke-width: 1px;\" />\n"
0000000000798948	mov	w1, #0x39
000000000079894c	mov	w2, #0x1
0000000000798950	mov	x3, x20
0000000000798954	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000798958	ldr	x27, [x27, #0x8]
000000000079895c	adrp	x8, 576 ; 0x9d8000
0000000000798960	add	x8, x8, #0x580
0000000000798964	add	x8, x8, #0x10
0000000000798968	str	x8, [sp, #0x38]
000000000079896c	ldr	x0, [sp, #0x78]
0000000000798970	cbz	x0, 0x79897c
0000000000798974	str	x0, [sp, #0x80]
0000000000798978	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079897c	ldr	x0, [sp, #0x60]
; ... (truncated 94 instructions)
```

### `Avoid::Router::processActions()`

- **符号原名**：`__ZN5Avoid6Router14processActionsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：284 行

```asm
0000000000793648	sub	sp, sp, #0xe0
000000000079364c	stp	x28, x27, [sp, #0x80]
0000000000793650	stp	x26, x25, [sp, #0x90]
0000000000793654	stp	x24, x23, [sp, #0xa0]
0000000000793658	stp	x22, x21, [sp, #0xb0]
000000000079365c	stp	x20, x19, [sp, #0xc0]
0000000000793660	stp	x29, x30, [sp, #0xd0]
0000000000793664	add	x29, sp, #0xd0
0000000000793668	mov	x20, x0
000000000079366c	ldrb	w8, [x0, #0x10f]
0000000000793670	cbz	w8, 0x793684
0000000000793674	ldrb	w8, [x20, #0x108]
0000000000793678	cmp	w8, #0x0
000000000079367c	cset	w28, ne
0000000000793680	b	0x793688
0000000000793684	mov	w28, #0x0
0000000000793688	bl	0x889478 ; symbol stub for: _clock
000000000079368c	str	x0, [x20, #0x268]
0000000000793690	strb	wzr, [x20, #0x270]
0000000000793694	add	x8, sp, #0x68
0000000000793698	stp	x8, x8, [sp, #0x68]
000000000079369c	str	xzr, [sp, #0x78]
00000000007936a0	add	x19, x20, #0x118
00000000007936a4	ldp	x0, x2, [x20, #0x120]
00000000007936a8	add	x3, sp, #0x10
00000000007936ac	mov	x1, x19
00000000007936b0	bl	__ZNSt3__14listIN5Avoid10ActionInfoENS_9allocatorIS2_EEE6__sortINS_6__lessIvvEEEENS_15__list_iteratorIS2_PvEESB_SB_mRT_
00000000007936b4	ldr	x26, [x20, #0x120]
00000000007936b8	cmp	x26, x19
00000000007936bc	b.eq	0x7938a0
00000000007936c0	mov	w8, #0x0
00000000007936c4	eor	w9, w28, #0x1
00000000007936c8	stp	w28, w9, [sp, #0x8]
00000000007936cc	mov	w28, #0x1
00000000007936d0	mov	x23, x26
00000000007936d4	ldr	w9, [x23, #0x10]!
00000000007936d8	cmp	w9, #0x5
00000000007936dc	lsl	w9, w28, w9
00000000007936e0	mov	w10, #0x2d
00000000007936e4	and	w9, w9, w10
00000000007936e8	ccmp	w9, #0x0, #0x4, ls
00000000007936ec	b.eq	0x793814
00000000007936f0	mov	x0, x23
00000000007936f4	bl	__ZNK5Avoid10ActionInfo8obstacleEv
00000000007936f8	mov	x21, x0
00000000007936fc	mov	x0, x23
0000000000793700	bl	__ZNK5Avoid10ActionInfo5shapeEv
0000000000793704	mov	x22, x0
0000000000793708	mov	x0, x23
000000000079370c	bl	__ZNK5Avoid10ActionInfo8junctionEv
0000000000793710	mov	x23, x0
0000000000793714	ldr	w27, [x26, #0x10]
0000000000793718	ldrb	w25, [x26, #0x90]
000000000079371c	mov	x0, x21
0000000000793720	bl	__ZNK5Avoid8Obstacle2idEv
0000000000793724	mov	x24, x0
0000000000793728	mov	x0, x21
000000000079372c	bl	__ZN5Avoid8Obstacle15removeFromGraphEv
0000000000793730	ldrb	w8, [x20, #0x10e]
0000000000793734	cbz	w8, 0x793768
0000000000793738	cmp	w27, #0x3
000000000079373c	b.eq	0x793744
0000000000793740	cbnz	w27, 0x79375c
0000000000793744	cmp	w25, #0x0
0000000000793748	cset	w8, ne
000000000079374c	ldr	w9, [sp, #0xc]
0000000000793750	orr	w8, w9, w8
0000000000793754	cmp	w8, #0x1
0000000000793758	b.ne	0x793768
000000000079375c	mov	x0, x20
0000000000793760	mov	x1, x21
0000000000793764	bl	__ZN5Avoid6Router56markPolylineConnectorsNeedingReroutingForDeletedObstacleEPNS_8ObstacleE
0000000000793768	mov	x0, x20
000000000079376c	mov	x1, x24
0000000000793770	bl	__ZN5Avoid6Router21adjustContainsWithDelEi
0000000000793774	cmp	w27, #0x3
0000000000793778	b.eq	0x793780
000000000079377c	cbnz	w27, 0x7937a4
0000000000793780	cbz	x22, 0x793794
0000000000793784	add	x1, x26, #0x20
0000000000793788	mov	x0, x22
000000000079378c	bl	__ZN5Avoid8ShapeRef17moveAttachedConnsERKNS_7PolygonE
0000000000793790	b	0x7937a4
0000000000793794	cbz	x23, 0x7937a4
0000000000793798	add	x1, x26, #0x78
000000000079379c	mov	x0, x23
00000000007937a0	bl	__ZN5Avoid11JunctionRef17moveAttachedConnsERKNS_5PointE
00000000007937a4	mov	x0, x21
00000000007937a8	bl	__ZN5Avoid8Obstacle12makeInactiveEv
00000000007937ac	mov	w8, #0x1
00000000007937b0	cbz	w27, 0x793814
00000000007937b4	cmp	w27, #0x3
00000000007937b8	b.eq	0x793814
00000000007937bc	strb	w28, [x20, #0x135]
00000000007937c0	mov	x0, x21
00000000007937c4	bl	__ZNK5Avoid8Obstacle2idEv
00000000007937c8	mov	x22, x0
00000000007937cc	mov	w0, #0x18
00000000007937d0	bl	0x889298 ; symbol stub for: __Znwm
00000000007937d4	str	w22, [x0, #0x10]
00000000007937d8	ldr	x8, [sp, #0x68]
00000000007937dc	add	x9, sp, #0x68
00000000007937e0	stp	x8, x9, [x0]
00000000007937e4	str	x0, [x8, #0x8]
00000000007937e8	ldr	x8, [sp, #0x78]
00000000007937ec	add	x8, x8, #0x1
00000000007937f0	str	x0, [sp, #0x68]
00000000007937f4	str	x8, [sp, #0x78]
00000000007937f8	cbz	x21, 0x79380c
00000000007937fc	ldr	x8, [x21]
0000000000793800	ldr	x8, [x8, #0x8]
0000000000793804	mov	x0, x21
0000000000793808	blr	x8
000000000079380c	strb	wzr, [x20, #0x135]
0000000000793810	mov	w8, #0x1
0000000000793814	ldr	x26, [x26, #0x8]
0000000000793818	cmp	x26, x19
000000000079381c	b.ne	0x7936d0
0000000000793820	ldr	w28, [sp, #0x8]
0000000000793824	tbz	w8, #0x0, 0x7938a0
0000000000793828	ldrb	w8, [x20, #0x280]
000000000079382c	cbz	w8, 0x7938a0
0000000000793830	ldrb	w8, [x20, #0x10d]
0000000000793834	cbz	w8, 0x793898
0000000000793838	ldr	x21, [x20, #0x120]
000000000079383c	cmp	x21, x19
0000000000793840	b.eq	0x793874
0000000000793844	mov	x0, x21
0000000000793848	ldr	w8, [x0, #0x10]!
000000000079384c	cmp	w8, #0x3
0000000000793850	ccmp	w8, #0x0, #0x4, ne
0000000000793854	b.ne	0x79386c
0000000000793858	bl	__ZNK5Avoid10ActionInfo8obstacleEv
000000000079385c	bl	__ZNK5Avoid8Obstacle2idEv
0000000000793860	mov	x1, x0
0000000000793864	mov	x0, x20
0000000000793868	bl	__ZN5Avoid6Router20checkAllBlockedEdgesEi
000000000079386c	ldr	x21, [x21, #0x8]
0000000000793870	b	0x79383c
0000000000793874	ldr	x21, [sp, #0x70]
0000000000793878	add	x22, sp, #0x68
000000000079387c	cmp	x21, x22
0000000000793880	b.eq	0x7938a0
0000000000793884	ldr	w1, [x21, #0x10]
0000000000793888	mov	x0, x20
000000000079388c	bl	__ZN5Avoid6Router20checkAllBlockedEdgesEi
0000000000793890	ldr	x21, [x21, #0x8]
0000000000793894	b	0x79387c
0000000000793898	mov	x0, x20
000000000079389c	bl	__ZN5Avoid6Router20checkAllMissingEdgesEv
00000000007938a0	ldr	x25, [x20, #0x120]
00000000007938a4	cmp	x25, x19
00000000007938a8	b.eq	0x793a2c
00000000007938ac	adrp	x8, 581 ; 0x9d8000
00000000007938b0	add	x8, x8, #0x580
00000000007938b4	add	x26, x8, #0x10
00000000007938b8	mov	x22, x25
00000000007938bc	ldr	w8, [x22, #0x10]!
00000000007938c0	cmp	w8, #0x4
00000000007938c4	ccmp	w8, #0x2, #0x4, ls
00000000007938c8	b.eq	0x7939d0
00000000007938cc	mov	x0, x22
00000000007938d0	bl	__ZNK5Avoid10ActionInfo8obstacleEv
00000000007938d4	mov	x21, x0
00000000007938d8	mov	x0, x22
00000000007938dc	bl	__ZNK5Avoid10ActionInfo5shapeEv
00000000007938e0	mov	x23, x0
00000000007938e4	mov	x0, x22
00000000007938e8	bl	__ZNK5Avoid10ActionInfo8junctionEv
00000000007938ec	mov	x24, x0
00000000007938f0	ldr	w27, [x25, #0x10]
00000000007938f4	mov	x0, x21
00000000007938f8	bl	__ZNK5Avoid8Obstacle2idEv
00000000007938fc	mov	x22, x0
0000000000793900	mov	x0, x21
0000000000793904	bl	__ZN5Avoid8Obstacle10makeActiveEv
0000000000793908	cmp	w27, #0x3
000000000079390c	b.eq	0x793914
0000000000793910	cbnz	w27, 0x793934
0000000000793914	cbz	x23, 0x793928
0000000000793918	add	x1, x25, #0x20
000000000079391c	mov	x0, x23
0000000000793920	bl	__ZN5Avoid8Obstacle10setNewPolyERKNS_7PolygonE
0000000000793924	b	0x793934
0000000000793928	add	x1, x25, #0x78
000000000079392c	mov	x0, x24
0000000000793930	bl	__ZN5Avoid11JunctionRef11setPositionERKNS_5PointE
0000000000793934	add	x8, sp, #0x10
0000000000793938	mov	x0, x21
000000000079393c	bl	__ZNK5Avoid8Obstacle14routingPolygonEv
0000000000793940	add	x1, sp, #0x10
0000000000793944	mov	x0, x20
0000000000793948	mov	x2, x22
000000000079394c	bl	__ZN5Avoid6Router21adjustContainsWithAddERKNS_7PolygonEi
0000000000793950	ldrb	w8, [x20, #0x280]
0000000000793954	cbz	w8, 0x79399c
0000000000793958	cmp	w27, #0x3
000000000079395c	b.eq	0x793964
0000000000793960	cbnz	w27, 0x793968
0000000000793964	tbnz	w28, #0x0, 0x793978
0000000000793968	add	x1, sp, #0x10
000000000079396c	mov	x0, x20
0000000000793970	mov	x2, x22
0000000000793974	bl	__ZN5Avoid6Router16newBlockingShapeERKNS_7PolygonEi
0000000000793978	ldrb	w8, [x20, #0x10c]
000000000079397c	cbz	w8, 0x79398c
0000000000793980	mov	x0, x21
0000000000793984	bl	__ZN5Avoid8Obstacle22computeVisibilitySweepEv
0000000000793988	b	0x793994
000000000079398c	mov	x0, x21
0000000000793990	bl	__ZN5Avoid8Obstacle22computeVisibilityNaiveEv
0000000000793994	mov	x0, x21
0000000000793998	bl	__ZN5Avoid8Obstacle27updatePinPolyLineVisibilityEv
000000000079399c	str	x26, [sp, #0x10]
00000000007939a0	ldr	x0, [sp, #0x50]
00000000007939a4	cbz	x0, 0x7939b0
00000000007939a8	str	x0, [sp, #0x58]
00000000007939ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007939b0	ldr	x0, [sp, #0x38]
00000000007939b4	cbz	x0, 0x7939c0
00000000007939b8	str	x0, [sp, #0x40]
00000000007939bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007939c0	ldr	x0, [sp, #0x20]
00000000007939c4	cbz	x0, 0x7939d0
00000000007939c8	str	x0, [sp, #0x28]
00000000007939cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007939d0	ldr	x25, [x25, #0x8]
00000000007939d4	cmp	x25, x19
00000000007939d8	b.ne	0x7938b8
00000000007939dc	ldr	x21, [x20, #0x120]
00000000007939e0	cmp	x21, x19
00000000007939e4	b.eq	0x793a2c
00000000007939e8	mov	x20, x21
00000000007939ec	ldr	w8, [x20, #0x10]!
00000000007939f0	cmp	w8, #0x6
00000000007939f4	b.ne	0x793a24
00000000007939f8	add	x22, x21, #0x98
00000000007939fc	ldr	x23, [x21, #0xa0]
0000000000793a00	cmp	x23, x22
0000000000793a04	b.eq	0x793a24
0000000000793a08	mov	x0, x20
0000000000793a0c	bl	__ZNK5Avoid10ActionInfo4connEv
0000000000793a10	ldr	w1, [x23, #0x10]
0000000000793a14	add	x2, x23, #0x18
0000000000793a18	bl	__ZN5Avoid7ConnRef14updateEndPointEjRKNS_7ConnEndE
0000000000793a1c	ldr	x23, [x23, #0x8]
0000000000793a20	b	0x793a00
0000000000793a24	ldr	x21, [x21, #0x8]
0000000000793a28	b	0x7939e0
0000000000793a2c	mov	x0, x19
; ... (truncated 34 instructions)
```

### `Avoid::buildOrthogonalChannelInfo(Avoid::Router*, unsigned long, std::__1::list<Avoid::ShiftSegment*, std::__1::allocator<Avoid::ShiftSegment*>>&)`

- **符号原名**：`__ZN5Avoid26buildOrthogonalChannelInfoEPNS_6RouterEmRNSt3__14listIPNS_12ShiftSegmentENS2_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：283 行

```asm
000000000076e1ec	sub	sp, sp, #0x140
000000000076e1f0	stp	d11, d10, [sp, #0xc0]
000000000076e1f4	stp	d9, d8, [sp, #0xd0]
000000000076e1f8	stp	x28, x27, [sp, #0xe0]
000000000076e1fc	stp	x26, x25, [sp, #0xf0]
000000000076e200	stp	x24, x23, [sp, #0x100]
000000000076e204	stp	x22, x21, [sp, #0x110]
000000000076e208	stp	x20, x19, [sp, #0x120]
000000000076e20c	stp	x29, x30, [sp, #0x130]
000000000076e210	add	x29, sp, #0x130
000000000076e214	str	x2, [sp, #0x8]
000000000076e218	ldr	x8, [x2, #0x10]
000000000076e21c	cbz	x8, 0x76e5d8
000000000076e220	mov	x21, x1
000000000076e224	mov	x24, x0
000000000076e228	mvn	w9, w21
000000000076e22c	and	x23, x9, #0x1
000000000076e230	ldr	x22, [x0, #0x18]
000000000076e234	add	x8, x22, x8
000000000076e238	lsl	x19, x8, #1
000000000076e23c	lsl	x9, x8, #4
000000000076e240	ubfx	x8, x8, #60, #3
000000000076e244	cmp	x8, #0x0
000000000076e248	csinv	x0, x9, xzr, eq
000000000076e24c	bl	0x88928c ; symbol stub for: __Znam
000000000076e250	mov	x20, x0
000000000076e254	str	x22, [sp]
000000000076e258	mov	w28, #0x0
000000000076e25c	cbz	x22, 0x76e3dc
000000000076e260	ldr	x24, [x24, #0x10]
000000000076e264	add	x8, sp, #0x50
000000000076e268	add	x22, x8, #0x18
000000000076e26c	fmov	d8, #0.50000000
000000000076e270	mov	w25, #0x1
000000000076e274	ldr	x27, [x24, #0x10]
000000000076e278	cbz	x27, 0x76e2a4
000000000076e27c	mov	x0, x27
000000000076e280	adrp	x1, 618 ; 0x9d8000
000000000076e284	add	x1, x1, #0xa10
000000000076e288	adrp	x2, 618 ; 0x9d8000
000000000076e28c	add	x2, x2, #0xae0
000000000076e290	mov	x3, #0x0
000000000076e294	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000076e298	cbz	x0, 0x76e2a4
000000000076e29c	bl	__ZNK5Avoid11JunctionRef13positionFixedEv
000000000076e2a0	tbz	w0, #0x0, 0x76e3d0
000000000076e2a4	add	x8, sp, #0x50
000000000076e2a8	mov	x0, x27
000000000076e2ac	bl	__ZNK5Avoid8Obstacle10routingBoxEv
000000000076e2b0	ldr	q0, [sp, #0x50]
000000000076e2b4	str	q0, [sp, #0x30]
000000000076e2b8	ldr	x8, [sp, #0x60]
000000000076e2bc	str	x8, [sp, #0x40]
000000000076e2c0	ldr	q0, [x22]
000000000076e2c4	str	q0, [sp, #0x10]
000000000076e2c8	ldr	x8, [x22, #0x10]
000000000076e2cc	str	x8, [sp, #0x20]
000000000076e2d0	add	x0, sp, #0x30
000000000076e2d4	mov	x1, x21
000000000076e2d8	bl	__ZN5Avoid5PointixEm
000000000076e2dc	ldr	d9, [x0]
000000000076e2e0	add	x0, sp, #0x10
000000000076e2e4	mov	x1, x21
000000000076e2e8	bl	__ZN5Avoid5PointixEm
000000000076e2ec	ldr	d10, [x0]
000000000076e2f0	add	x0, sp, #0x30
000000000076e2f4	mov	x1, x21
000000000076e2f8	bl	__ZN5Avoid5PointixEm
000000000076e2fc	ldr	d0, [x0]
000000000076e300	fsub	d0, d10, d0
000000000076e304	fmul	d0, d0, d8
000000000076e308	fadd	d9, d9, d0
000000000076e30c	mov	w0, #0x60
000000000076e310	bl	0x889298 ; symbol stub for: __Znwm
000000000076e314	mov	x26, x0
000000000076e318	adrp	x8, 618 ; 0x9d8000
000000000076e31c	add	x8, x8, #0x4b0
000000000076e320	stp	x8, x27, [x0]
000000000076e324	stp	xzr, xzr, [x0, #0x10]
000000000076e328	str	d9, [x0, #0x20]
000000000076e32c	stp	xzr, xzr, [x0, #0x50]
000000000076e330	str	xzr, [x0, #0x48]
000000000076e334	add	x8, sp, #0x80
000000000076e338	mov	x0, x27
000000000076e33c	bl	__ZNK5Avoid8Obstacle10routingBoxEv
000000000076e340	ldr	q0, [sp, #0x80]
000000000076e344	stur	q0, [x26, #0x28]
000000000076e348	ldur	q0, [sp, #0x98]
000000000076e34c	stur	q0, [x26, #0x38]
000000000076e350	mov	w0, #0x18
000000000076e354	bl	0x889298 ; symbol stub for: __Znwm
000000000076e358	mov	x27, x0
000000000076e35c	add	x0, sp, #0x30
000000000076e360	mov	x1, x23
000000000076e364	bl	__ZN5Avoid5PointixEm
000000000076e368	ldr	d0, [x0]
000000000076e36c	mov	w8, #0x1
000000000076e370	str	w8, [x27]
000000000076e374	str	x26, [x27, #0x8]
000000000076e378	str	d0, [x27, #0x10]
000000000076e37c	str	x27, [x20, w28, uxtw #3]
000000000076e380	mov	w0, #0x18
000000000076e384	bl	0x889298 ; symbol stub for: __Znwm
000000000076e388	mov	x27, x0
000000000076e38c	add	x0, sp, #0x10
000000000076e390	mov	x1, x23
000000000076e394	bl	__ZN5Avoid5PointixEm
000000000076e398	add	w8, w28, #0x1
000000000076e39c	ldr	d0, [x0]
000000000076e3a0	mov	w9, #0x5
000000000076e3a4	str	w9, [x27]
000000000076e3a8	str	x26, [x27, #0x8]
000000000076e3ac	str	d0, [x27, #0x10]
000000000076e3b0	add	w28, w28, #0x2
000000000076e3b4	str	x27, [x20, w8, uxtw #3]
000000000076e3b8	ldr	x24, [x24, #0x8]
000000000076e3bc	ldr	x8, [sp]
000000000076e3c0	cmp	x8, w25, uxtw
000000000076e3c4	add	w25, w25, #0x1
000000000076e3c8	b.hi	0x76e274
000000000076e3cc	b	0x76e3dc
000000000076e3d0	ldr	x24, [x24, #0x8]
000000000076e3d4	sub	x19, x19, #0x2
000000000076e3d8	b	0x76e3bc
000000000076e3dc	ldr	x8, [sp, #0x8]
000000000076e3e0	ldr	x22, [x8, #0x8]
000000000076e3e4	cmp	x22, x8
000000000076e3e8	b.eq	0x76e4d0
000000000076e3ec	ldr	x0, [x22, #0x10]
000000000076e3f0	ldr	x8, [x0]
000000000076e3f4	ldr	x8, [x8, #0x10]
000000000076e3f8	blr	x8
000000000076e3fc	mov	x26, x0
000000000076e400	ldr	x0, [x22, #0x10]
000000000076e404	ldr	x8, [x0]
000000000076e408	ldr	x8, [x8, #0x18]
000000000076e40c	blr	x8
000000000076e410	mov	x25, x0
000000000076e414	mov	w0, #0x60
000000000076e418	bl	0x889298 ; symbol stub for: __Znwm
000000000076e41c	mov	x24, x0
000000000076e420	ldr	x27, [x22, #0x10]
000000000076e424	mov	x0, x26
000000000076e428	mov	x1, x21
000000000076e42c	bl	__ZNK5Avoid5PointixEm
000000000076e430	ldr	d0, [x0]
000000000076e434	adrp	x8, 618 ; 0x9d8000
000000000076e438	add	x8, x8, #0x4b0
000000000076e43c	stp	x8, xzr, [x24]
000000000076e440	stp	xzr, x27, [x24, #0x10]
000000000076e444	str	d0, [x24, #0x20]
000000000076e448	movi.2d	v0, #0000000000000000
000000000076e44c	stur	q0, [x24, #0x28]
000000000076e450	stur	q0, [x24, #0x38]
000000000076e454	stur	q0, [x24, #0x48]
000000000076e458	str	xzr, [x24, #0x58]
000000000076e45c	mov	w0, #0x18
000000000076e460	bl	0x889298 ; symbol stub for: __Znwm
000000000076e464	mov	x27, x0
000000000076e468	mov	x0, x26
000000000076e46c	mov	x1, x23
000000000076e470	bl	__ZNK5Avoid5PointixEm
000000000076e474	ldr	d0, [x0]
000000000076e478	mov	w8, #0x2
000000000076e47c	str	w8, [x27]
000000000076e480	str	x24, [x27, #0x8]
000000000076e484	str	d0, [x27, #0x10]
000000000076e488	str	x27, [x20, w28, uxtw #3]
000000000076e48c	mov	w0, #0x18
000000000076e490	bl	0x889298 ; symbol stub for: __Znwm
000000000076e494	mov	x26, x0
000000000076e498	mov	x0, x25
000000000076e49c	mov	x1, x23
000000000076e4a0	bl	__ZNK5Avoid5PointixEm
000000000076e4a4	add	w8, w28, #0x1
000000000076e4a8	ldr	d0, [x0]
000000000076e4ac	mov	w9, #0x4
000000000076e4b0	str	w9, [x26]
000000000076e4b4	str	x24, [x26, #0x8]
000000000076e4b8	str	d0, [x26, #0x10]
000000000076e4bc	add	w28, w28, #0x2
000000000076e4c0	str	x26, [x20, w8, uxtw #3]
000000000076e4c4	ldr	x22, [x22, #0x8]
000000000076e4c8	ldr	x8, [sp, #0x8]
000000000076e4cc	b	0x76e3e4
000000000076e4d0	adrp	x3, -1 ; 0x76d000
000000000076e4d4	add	x3, x3, #0xd84
000000000076e4d8	mov	x0, x20
000000000076e4dc	mov	x1, x19
000000000076e4e0	mov	w2, #0x8
000000000076e4e4	bl	0x8898b0 ; symbol stub for: _qsort
000000000076e4e8	add	x8, sp, #0x80
000000000076e4ec	stp	xzr, xzr, [sp, #0x88]
000000000076e4f0	add	x8, x8, #0x8
000000000076e4f4	str	x8, [sp, #0x80]
000000000076e4f8	cbz	x19, 0x76e508
000000000076e4fc	ldr	x8, [x20]
000000000076e500	ldr	d8, [x8, #0x10]
000000000076e504	b	0x76e50c
000000000076e508	movi	d8, #0000000000000000
000000000076e50c	mov	x23, #0x0
000000000076e510	mov	w24, #0x0
000000000076e514	cmp	x19, x23
000000000076e518	b.eq	0x76e52c
000000000076e51c	ldr	x1, [x20, x23, lsl #3]
000000000076e520	ldr	d0, [x1, #0x10]
000000000076e524	fcmp	d0, d8
000000000076e528	b.eq	0x76e588
000000000076e52c	add	x25, x20, w24, uxtw #3
000000000076e530	sub	w26, w23, w24
000000000076e534	mov	w22, #0x2
000000000076e538	mov	x27, x26
000000000076e53c	mov	x28, x25
000000000076e540	cmp	w24, w23
000000000076e544	b.hs	0x76e568
000000000076e548	ldr	x1, [x28]
000000000076e54c	add	x0, sp, #0x80
000000000076e550	mov	x2, x21
000000000076e554	mov	x3, x22
000000000076e558	bl	__ZN5AvoidL17processShiftEventERNSt3__13setIPNS_4NodeENS_10CmpNodePosENS0_9allocatorIS3_EEEEPNS_5EventEmj
000000000076e55c	add	x28, x28, #0x8
000000000076e560	subs	w27, w27, #0x1
000000000076e564	b.ne	0x76e548
000000000076e568	add	w22, w22, #0x1
000000000076e56c	cmp	w22, #0x5
000000000076e570	b.ne	0x76e538
000000000076e574	cmp	x19, x23
000000000076e578	b.eq	0x76e5a4
000000000076e57c	ldr	x1, [x20, x23, lsl #3]
000000000076e580	ldr	d8, [x1, #0x10]
000000000076e584	mov	x24, x23
000000000076e588	add	x0, sp, #0x80
000000000076e58c	mov	x2, x21
000000000076e590	mov	w3, #0x1
000000000076e594	bl	__ZN5AvoidL17processShiftEventERNSt3__13setIPNS_4NodeENS_10CmpNodePosENS0_9allocatorIS3_EEEEPNS_5EventEmj
000000000076e598	add	w23, w23, #0x1
000000000076e59c	cmp	x19, x23
000000000076e5a0	b.hs	0x76e514
000000000076e5a4	cbz	x19, 0x76e5c4
000000000076e5a8	mov	x21, #0x0
000000000076e5ac	ldr	x0, [x20, x21, lsl #3]
000000000076e5b0	cbz	x0, 0x76e5b8
000000000076e5b4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000076e5b8	add	w21, w21, #0x1
000000000076e5bc	cmp	x19, x21
000000000076e5c0	b.hi	0x76e5ac
000000000076e5c4	mov	x0, x20
000000000076e5c8	bl	0x889274 ; symbol stub for: __ZdaPv
000000000076e5cc	ldr	x1, [sp, #0x88]
000000000076e5d0	add	x0, sp, #0x80
; ... (truncated 33 instructions)
```

### `Avoid::IncSolver::blockGraphIsCyclic()`

- **符号原名**：`__ZN5Avoid9IncSolver18blockGraphIsCyclicEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：272 行

```asm
0000000000781dd0	sub	sp, sp, #0xb0
0000000000781dd4	stp	x28, x27, [sp, #0x50]
0000000000781dd8	stp	x26, x25, [sp, #0x60]
0000000000781ddc	stp	x24, x23, [sp, #0x70]
0000000000781de0	stp	x22, x21, [sp, #0x80]
0000000000781de4	stp	x20, x19, [sp, #0x90]
0000000000781de8	stp	x29, x30, [sp, #0xa0]
0000000000781dec	add	x29, sp, #0xa0
0000000000781df0	add	x8, sp, #0x28
0000000000781df4	add	x8, x8, #0x8
0000000000781df8	stp	xzr, xzr, [sp, #0x30]
0000000000781dfc	stp	xzr, x8, [sp, #0x20]
0000000000781e00	stp	xzr, xzr, [sp, #0x10]
0000000000781e04	ldr	x8, [x0, #0x8]
0000000000781e08	ldp	x8, x9, [x8, #0x8]
0000000000781e0c	subs	x8, x9, x8
0000000000781e10	b.eq	0x782168
0000000000781e14	mov	x19, x0
0000000000781e18	mov	x24, #0x0
0000000000781e1c	asr	x8, x8, #3
0000000000781e20	add	x9, sp, #0x10
0000000000781e24	add	x20, x9, #0x10
0000000000781e28	cmp	x8, #0x1
0000000000781e2c	csinc	x23, x8, xzr, hi
0000000000781e30	mov	x25, #0x7ffffffffffffff8
0000000000781e34	mov	x26, #0x1fffffffffffffff
0000000000781e38	add	x27, sp, #0x8
0000000000781e3c	adrp	x21, 547 ; 0x9a4000
0000000000781e40	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000781e44	ldr	x8, [x19, #0x8]
0000000000781e48	ldr	x8, [x8, #0x8]
0000000000781e4c	ldr	x8, [x8, x24, lsl #3]
0000000000781e50	str	x8, [sp, #0x8]
0000000000781e54	mov	w0, #0x30
0000000000781e58	bl	0x889298 ; symbol stub for: __Znwm
0000000000781e5c	mov	x22, x0
0000000000781e60	mov	x8, x0
0000000000781e64	str	xzr, [x8, #0x8]!
0000000000781e68	str	x8, [x0]
0000000000781e6c	mov	x8, x0
0000000000781e70	str	xzr, [x8, #0x20]!
0000000000781e74	str	xzr, [x0, #0x28]
0000000000781e78	stp	xzr, x8, [x0, #0x10]
0000000000781e7c	ldp	x8, x9, [sp, #0x18]
0000000000781e80	cmp	x8, x9
0000000000781e84	b.eq	0x781e94
0000000000781e88	str	x22, [x8], #0x8
0000000000781e8c	str	x8, [sp, #0x18]
0000000000781e90	b	0x781f18
0000000000781e94	ldr	x9, [sp, #0x10]
0000000000781e98	sub	x8, x8, x9
0000000000781e9c	asr	x28, x8, #3
0000000000781ea0	add	x9, x28, #0x1
0000000000781ea4	lsr	x10, x9, #61
0000000000781ea8	cbnz	x10, 0x7821c4
0000000000781eac	asr	x10, x8, #2
0000000000781eb0	cmp	x10, x9
0000000000781eb4	csel	x9, x10, x9, hi
0000000000781eb8	cmp	x8, x25
0000000000781ebc	csel	x1, x9, x26, lo
0000000000781ec0	cbz	x1, 0x781ed0
0000000000781ec4	mov	x0, x20
0000000000781ec8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid4nodeEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000781ecc	b	0x781ed4
0000000000781ed0	mov	x0, #0x0
0000000000781ed4	add	x9, x0, x28, lsl #3
0000000000781ed8	mov	x10, x9
0000000000781edc	str	x22, [x10], #0x8
0000000000781ee0	ldp	x11, x8, [sp, #0x10]
0000000000781ee4	cmp	x8, x11
0000000000781ee8	b.eq	0x781f00
0000000000781eec	ldr	x12, [x8, #-0x8]!
0000000000781ef0	str	x12, [x9, #-0x8]!
0000000000781ef4	cmp	x8, x11
0000000000781ef8	b.ne	0x781eec
0000000000781efc	ldr	x8, [sp, #0x10]
0000000000781f00	add	x11, x0, x1, lsl #3
0000000000781f04	stp	x9, x10, [sp, #0x10]
0000000000781f08	str	x11, [sp, #0x20]
0000000000781f0c	cbz	x8, 0x781f18
0000000000781f10	mov	x0, x8
0000000000781f14	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000781f18	str	x27, [sp, #0x48]
0000000000781f1c	add	x0, sp, #0x28
0000000000781f20	add	x1, sp, #0x8
0000000000781f24	add	x3, sp, #0x48
0000000000781f28	mov	x4, sp
0000000000781f2c	mov	x2, x21
0000000000781f30	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid5BlockEPNS2_4nodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
0000000000781f34	str	x22, [x0, #0x28]
0000000000781f38	add	x24, x24, #0x1
0000000000781f3c	cmp	x24, x23
0000000000781f40	b.ne	0x781e44
0000000000781f44	mov	x22, #0x0
0000000000781f48	add	x24, sp, #0x8
0000000000781f4c	adrp	x20, 547 ; 0x9a4000
0000000000781f50	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000781f54	mov	x25, sp
0000000000781f58	ldr	x8, [x19, #0x8]
0000000000781f5c	ldr	x8, [x8, #0x8]
0000000000781f60	ldr	x0, [x8, x22, lsl #3]
0000000000781f64	str	x0, [sp, #0x8]
0000000000781f68	add	x1, x0, #0x40
0000000000781f6c	mov	w2, #0x1
0000000000781f70	bl	__ZN5Avoid5Block19setUpConstraintHeapERPNSt3__114priority_queueIPNS_10ConstraintENS1_6vectorIS4_NS1_9allocatorIS4_EEEENS_18CompareConstraintsEEEb
0000000000781f74	ldr	x0, [sp, #0x8]
0000000000781f78	bl	__ZN5Avoid5Block19findMinInConstraintEv
0000000000781f7c	cbz	x0, 0x781fec
0000000000781f80	ldr	x8, [x0]
0000000000781f84	ldr	x8, [x8, #0x30]
0000000000781f88	str	x8, [sp]
0000000000781f8c	str	x24, [sp, #0x48]
0000000000781f90	add	x0, sp, #0x28
0000000000781f94	add	x1, sp, #0x8
0000000000781f98	add	x3, sp, #0x48
0000000000781f9c	add	x4, sp, #0x40
0000000000781fa0	mov	x2, x20
0000000000781fa4	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid5BlockEPNS2_4nodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
0000000000781fa8	ldr	x21, [x0, #0x28]
0000000000781fac	str	x25, [sp, #0x48]
0000000000781fb0	add	x0, sp, #0x28
0000000000781fb4	mov	x1, sp
0000000000781fb8	add	x3, sp, #0x48
0000000000781fbc	add	x4, sp, #0x40
0000000000781fc0	mov	x2, x20
0000000000781fc4	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid5BlockEPNS2_4nodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
0000000000781fc8	add	x1, x0, #0x28
0000000000781fcc	mov	x0, x21
0000000000781fd0	mov	x2, x1
0000000000781fd4	bl	__ZNSt3__16__treeIPN5Avoid4nodeENS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000781fd8	ldr	x0, [sp, #0x8]
0000000000781fdc	bl	__ZN5Avoid5Block21deleteMinInConstraintEv
0000000000781fe0	ldr	x0, [sp, #0x8]
0000000000781fe4	bl	__ZN5Avoid5Block19findMinInConstraintEv
0000000000781fe8	cbnz	x0, 0x781f80
0000000000781fec	ldr	x0, [sp, #0x8]
0000000000781ff0	add	x1, x0, #0x48
0000000000781ff4	mov	w2, #0x0
0000000000781ff8	bl	__ZN5Avoid5Block19setUpConstraintHeapERPNSt3__114priority_queueIPNS_10ConstraintENS1_6vectorIS4_NS1_9allocatorIS4_EEEENS_18CompareConstraintsEEEb
0000000000781ffc	ldr	x0, [sp, #0x8]
0000000000782000	bl	__ZN5Avoid5Block20findMinOutConstraintEv
0000000000782004	cbz	x0, 0x782074
0000000000782008	ldr	x8, [x0, #0x8]
000000000078200c	ldr	x8, [x8, #0x30]
0000000000782010	str	x8, [sp]
0000000000782014	str	x24, [sp, #0x48]
0000000000782018	add	x0, sp, #0x28
000000000078201c	add	x1, sp, #0x8
0000000000782020	add	x3, sp, #0x48
0000000000782024	add	x4, sp, #0x40
0000000000782028	mov	x2, x20
000000000078202c	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid5BlockEPNS2_4nodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
0000000000782030	ldr	x21, [x0, #0x28]
0000000000782034	str	x25, [sp, #0x48]
0000000000782038	add	x0, sp, #0x28
000000000078203c	mov	x1, sp
0000000000782040	add	x3, sp, #0x48
0000000000782044	add	x4, sp, #0x40
0000000000782048	mov	x2, x20
000000000078204c	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid5BlockEPNS2_4nodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
0000000000782050	add	x1, x0, #0x28
0000000000782054	add	x0, x21, #0x18
0000000000782058	mov	x2, x1
000000000078205c	bl	__ZNSt3__16__treeIPN5Avoid4nodeENS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000782060	ldr	x0, [sp, #0x8]
0000000000782064	bl	__ZN5Avoid5Block22deleteMinOutConstraintEv
0000000000782068	ldr	x0, [sp, #0x8]
000000000078206c	bl	__ZN5Avoid5Block20findMinOutConstraintEv
0000000000782070	cbnz	x0, 0x782008
0000000000782074	add	x22, x22, #0x1
0000000000782078	cmp	x22, x23
000000000078207c	b.ne	0x781f58
0000000000782080	b	0x782168
0000000000782084	str	xzr, [sp, #0x48]
0000000000782088	cmp	x0, x8
000000000078208c	b.eq	0x7820b4
0000000000782090	mov	x20, x0
0000000000782094	ldr	x19, [x20]
0000000000782098	str	x19, [sp, #0x48]
000000000078209c	ldr	x9, [x19, #0x10]
00000000007820a0	cbz	x9, 0x7820bc
00000000007820a4	add	x20, x20, #0x8
00000000007820a8	cmp	x20, x8
00000000007820ac	b.ne	0x782094
00000000007820b0	b	0x782184
00000000007820b4	mov	x19, #0x0
00000000007820b8	mov	x20, x0
00000000007820bc	cmp	x20, x8
00000000007820c0	b.eq	0x782184
00000000007820c4	add	x1, x20, #0x8
00000000007820c8	subs	x21, x8, x1
00000000007820cc	b.eq	0x7820e0
00000000007820d0	mov	x0, x20
00000000007820d4	mov	x2, x21
00000000007820d8	bl	0x889694 ; symbol stub for: _memmove
00000000007820dc	ldr	x19, [sp, #0x48]
00000000007820e0	add	x8, x20, x21
00000000007820e4	str	x8, [sp, #0x18]
00000000007820e8	ldr	x20, [x19, #0x18]
00000000007820ec	add	x8, x19, #0x20
00000000007820f0	cmp	x20, x8
00000000007820f4	b.eq	0x782148
00000000007820f8	ldr	x0, [x20, #0x20]
00000000007820fc	add	x1, sp, #0x48
0000000000782100	bl	__ZNSt3__16__treeIPN5Avoid4nodeENS_4lessIS3_EENS_9allocatorIS3_EEE14__erase_uniqueIS3_EEmRKT_
0000000000782104	ldr	x9, [x20, #0x8]
0000000000782108	cbz	x9, 0x78211c
000000000078210c	mov	x8, x9
0000000000782110	ldr	x9, [x9]
0000000000782114	cbnz	x9, 0x78210c
0000000000782118	b	0x782130
000000000078211c	ldr	x8, [x20, #0x10]
0000000000782120	ldr	x9, [x8]
0000000000782124	cmp	x9, x20
0000000000782128	mov	x20, x8
000000000078212c	b.ne	0x78211c
0000000000782130	ldr	x19, [sp, #0x48]
0000000000782134	add	x9, x19, #0x20
0000000000782138	mov	x20, x8
000000000078213c	cmp	x8, x9
0000000000782140	b.ne	0x7820f8
0000000000782144	cbz	x19, 0x782168
0000000000782148	add	x0, x19, #0x18
000000000078214c	ldr	x1, [x19, #0x20]
0000000000782150	bl	__ZNSt3__16__treeIPN5Avoid4nodeENS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000782154	ldr	x1, [x19, #0x8]
0000000000782158	mov	x0, x19
000000000078215c	bl	__ZNSt3__16__treeIPN5Avoid4nodeENS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000782160	mov	x0, x19
0000000000782164	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000782168	ldp	x0, x8, [sp, #0x10]
000000000078216c	cmp	x8, x0
0000000000782170	b.ne	0x782084
0000000000782174	mov	w19, #0x0
0000000000782178	mov	x0, x8
000000000078217c	cbnz	x0, 0x78218c
0000000000782180	b	0x782194
0000000000782184	mov	w19, #0x1
0000000000782188	cbz	x0, 0x782194
000000000078218c	str	x0, [sp, #0x18]
0000000000782190	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000782194	ldr	x1, [sp, #0x30]
0000000000782198	add	x0, sp, #0x28
000000000078219c	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid5BlockEPNS2_4nodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000007821a0	mov	x0, x19
00000000007821a4	ldp	x29, x30, [sp, #0xa0]
00000000007821a8	ldp	x20, x19, [sp, #0x90]
00000000007821ac	ldp	x22, x21, [sp, #0x80]
00000000007821b0	ldp	x24, x23, [sp, #0x70]
00000000007821b4	ldp	x26, x25, [sp, #0x60]
; ... (truncated 22 instructions)
```

### `Avoid::Router::outputDiagramText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)`

- **符号原名**：`__ZN5Avoid6Router17outputDiagramTextENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：257 行

```asm
0000000000798b80	sub	sp, sp, #0xf0
0000000000798b84	stp	x28, x27, [sp, #0x90]
0000000000798b88	stp	x26, x25, [sp, #0xa0]
0000000000798b8c	stp	x24, x23, [sp, #0xb0]
0000000000798b90	stp	x22, x21, [sp, #0xc0]
0000000000798b94	stp	x20, x19, [sp, #0xd0]
0000000000798b98	stp	x29, x30, [sp, #0xe0]
0000000000798b9c	add	x29, sp, #0xe0
0000000000798ba0	mov	x20, x0
0000000000798ba4	stp	xzr, xzr, [x29, #-0x68]
0000000000798ba8	stur	xzr, [x29, #-0x58]
0000000000798bac	ldrsb	w8, [x1, #0x17]
0000000000798bb0	tbnz	w8, #0x1f, 0x798bc8
0000000000798bb4	and	x8, x8, #0xff
0000000000798bb8	cbz	x8, 0x798bd0
0000000000798bbc	sub	x0, x29, #0x68
0000000000798bc0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000798bc4	b	0x798be0
0000000000798bc8	ldr	x8, [x1, #0x8]
0000000000798bcc	cbnz	x8, 0x798bbc
0000000000798bd0	adrp	x1, 442 ; 0x952000
0000000000798bd4	add	x1, x1, #0x7fa ; literal pool for: "libavoid-diagram"
0000000000798bd8	sub	x0, x29, #0x68
0000000000798bdc	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000798be0	adrp	x1, 409 ; 0x931000
0000000000798be4	add	x1, x1, #0x48f ; literal pool for: ".txt"
0000000000798be8	sub	x19, x29, #0x68
0000000000798bec	sub	x0, x29, #0x68
0000000000798bf0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000798bf4	ldursb	w8, [x29, #-0x51]
0000000000798bf8	ldur	x9, [x29, #-0x68]
0000000000798bfc	cmp	w8, #0x0
0000000000798c00	csel	x0, x9, x19, lt
0000000000798c04	adrp	x1, 389 ; 0x91d000
0000000000798c08	add	x1, x1, #0x3e8 ; literal pool for: "w"
0000000000798c0c	bl	0x889538 ; symbol stub for: _fopen
0000000000798c10	mov	x19, x0
0000000000798c14	cbz	x0, 0x798ee8
0000000000798c18	add	x22, x20, #0x8
0000000000798c1c	str	x20, [sp, #0x18]
0000000000798c20	ldr	x24, [x20, #0x10]
0000000000798c24	cmp	x24, x22
0000000000798c28	b.eq	0x798d3c
0000000000798c2c	adrp	x21, 576 ; 0x9d8000
0000000000798c30	add	x21, x21, #0xa10
0000000000798c34	adrp	x23, 576 ; 0x9d8000
0000000000798c38	add	x23, x23, #0x410
0000000000798c3c	adrp	x25, 442 ; 0x952000
0000000000798c40	add	x25, x25, #0x957 ; literal pool for: "x=%g\n"
0000000000798c44	adrp	x26, 442 ; 0x952000
0000000000798c48	add	x26, x26, #0x95d ; literal pool for: "y=%g\n"
0000000000798c4c	adrp	x27, 442 ; 0x952000
0000000000798c50	add	x27, x27, #0x963 ; literal pool for: "width=%g\n"
0000000000798c54	adrp	x28, 442 ; 0x952000
0000000000798c58	add	x28, x28, #0x96d ; literal pool for: "height=%g\n"
0000000000798c5c	ldr	x20, [x24, #0x10]
0000000000798c60	cbz	x20, 0x798d30
0000000000798c64	mov	x0, x20
0000000000798c68	mov	x1, x21
0000000000798c6c	mov	x2, x23
0000000000798c70	mov	x3, #0x0
0000000000798c74	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000798c78	cbz	x0, 0x798d30
0000000000798c7c	mov	x0, x20
0000000000798c80	bl	__ZNK5Avoid8Obstacle7polygonEv
0000000000798c84	add	x8, sp, #0x20
0000000000798c88	movi	d0, #0000000000000000
0000000000798c8c	bl	__ZNK5Avoid16PolygonInterface17offsetBoundingBoxEd
0000000000798c90	adrp	x0, 442 ; 0x952000
0000000000798c94	add	x0, x0, #0x94a ; literal pool for: "rect\n"
0000000000798c98	mov	w1, #0x5
0000000000798c9c	mov	w2, #0x1
0000000000798ca0	mov	x3, x19
0000000000798ca4	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000798ca8	mov	x0, x20
0000000000798cac	bl	__ZNK5Avoid8Obstacle2idEv
0000000000798cb0	str	x0, [sp]
0000000000798cb4	mov	x0, x19
0000000000798cb8	adrp	x1, 442 ; 0x952000
0000000000798cbc	add	x1, x1, #0x950 ; literal pool for: "id=%u\n"
0000000000798cc0	bl	0x889544 ; symbol stub for: _fprintf
0000000000798cc4	ldr	d0, [sp, #0x20]
0000000000798cc8	str	d0, [sp]
0000000000798ccc	mov	x0, x19
0000000000798cd0	mov	x1, x25
0000000000798cd4	bl	0x889544 ; symbol stub for: _fprintf
0000000000798cd8	ldr	d0, [sp, #0x28]
0000000000798cdc	str	d0, [sp]
0000000000798ce0	mov	x0, x19
0000000000798ce4	mov	x1, x26
0000000000798ce8	bl	0x889544 ; symbol stub for: _fprintf
0000000000798cec	ldr	d0, [sp, #0x38]
0000000000798cf0	ldr	d1, [sp, #0x20]
0000000000798cf4	fsub	d0, d0, d1
0000000000798cf8	str	d0, [sp]
0000000000798cfc	mov	x0, x19
0000000000798d00	mov	x1, x27
0000000000798d04	bl	0x889544 ; symbol stub for: _fprintf
0000000000798d08	ldr	d0, [sp, #0x40]
0000000000798d0c	ldr	d1, [sp, #0x28]
0000000000798d10	fsub	d0, d0, d1
0000000000798d14	str	d0, [sp]
0000000000798d18	mov	x0, x19
0000000000798d1c	mov	x1, x28
0000000000798d20	bl	0x889544 ; symbol stub for: _fprintf
0000000000798d24	mov	w0, #0xa
0000000000798d28	mov	x1, x19
0000000000798d2c	bl	0x889550 ; symbol stub for: _fputc
0000000000798d30	ldr	x24, [x24, #0x8]
0000000000798d34	cmp	x24, x22
0000000000798d38	b.ne	0x798c5c
0000000000798d3c	ldr	x8, [sp, #0x18]
0000000000798d40	add	x28, x8, #0x20
0000000000798d44	ldr	x23, [x8, #0x28]
0000000000798d48	cmp	x23, x28
0000000000798d4c	b.eq	0x798ed4
0000000000798d50	add	x8, sp, #0x20
0000000000798d54	add	x20, x8, #0x10
0000000000798d58	add	x21, x8, #0x28
0000000000798d5c	add	x22, x8, #0x40
0000000000798d60	adrp	x8, 576 ; 0x9d8000
0000000000798d64	add	x8, x8, #0x580
0000000000798d68	add	x24, x8, #0x10
0000000000798d6c	adrp	x25, 442 ; 0x952000
0000000000798d70	add	x25, x25, #0x97e ; literal pool for: "p%zu: %g %g "
0000000000798d74	ldr	x26, [x23, #0x10]
0000000000798d78	mov	x0, x26
0000000000798d7c	bl	__ZN5Avoid7ConnRef12displayRouteEv
0000000000798d80	mov	x27, x0
0000000000798d84	str	x24, [sp, #0x20]
0000000000798d88	ldr	w8, [x0, #0x8]
0000000000798d8c	str	w8, [sp, #0x28]
0000000000798d90	stp	xzr, xzr, [x20, #0x8]
0000000000798d94	str	xzr, [x20]
0000000000798d98	ldp	x1, x2, [x0, #0x10]
0000000000798d9c	sub	x8, x2, x1
0000000000798da0	asr	x8, x8, #3
0000000000798da4	mov	x9, #-0x5555555555555556
0000000000798da8	movk	x9, #0xaaab
0000000000798dac	mul	x3, x8, x9
0000000000798db0	mov	x0, x20
0000000000798db4	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000798db8	stp	xzr, xzr, [x21, #0x8]
0000000000798dbc	str	xzr, [x21]
0000000000798dc0	ldp	x1, x2, [x27, #0x28]
0000000000798dc4	sub	x3, x2, x1
0000000000798dc8	mov	x0, x21
0000000000798dcc	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE16__init_with_sizeB8ue170006IPcS5_EEvT_T0_m
0000000000798dd0	stp	xzr, xzr, [x22, #0x8]
0000000000798dd4	str	xzr, [x22]
0000000000798dd8	ldp	x1, x2, [x27, #0x40]
0000000000798ddc	sub	x8, x2, x1
0000000000798de0	asr	x3, x8, #5
0000000000798de4	mov	x0, x22
0000000000798de8	bl	__ZNSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
0000000000798dec	add	x0, sp, #0x20
0000000000798df0	bl	__ZNK5Avoid7Polygon5emptyEv
0000000000798df4	tbnz	w0, #0x0, 0x798e88
0000000000798df8	adrp	x0, 442 ; 0x952000
0000000000798dfc	add	x0, x0, #0x978 ; literal pool for: "path\n"
0000000000798e00	mov	w1, #0x5
0000000000798e04	mov	w2, #0x1
0000000000798e08	mov	x3, x19
0000000000798e0c	bl	0x8895b0 ; symbol stub for: _fwrite
0000000000798e10	mov	x0, x26
0000000000798e14	bl	__ZNK5Avoid7ConnRef2idEv
0000000000798e18	str	x0, [sp]
0000000000798e1c	mov	x0, x19
0000000000798e20	adrp	x1, 442 ; 0x952000
0000000000798e24	add	x1, x1, #0x950 ; literal pool for: "id=%u\n"
0000000000798e28	bl	0x889544 ; symbol stub for: _fprintf
0000000000798e2c	mov	x26, #0x0
0000000000798e30	mov	x27, #0x0
0000000000798e34	add	x0, sp, #0x20
0000000000798e38	bl	__ZNK5Avoid7Polygon4sizeEv
0000000000798e3c	cmp	x27, x0
0000000000798e40	b.hs	0x798e7c
0000000000798e44	ldr	x8, [sp, #0x30]
0000000000798e48	add	x8, x8, x26
0000000000798e4c	ldp	d0, d1, [x8]
0000000000798e50	stp	d0, d1, [sp, #0x8]
0000000000798e54	str	x27, [sp]
0000000000798e58	mov	x0, x19
0000000000798e5c	mov	x1, x25
0000000000798e60	bl	0x889544 ; symbol stub for: _fprintf
0000000000798e64	mov	w0, #0xa
0000000000798e68	mov	x1, x19
0000000000798e6c	bl	0x889550 ; symbol stub for: _fputc
0000000000798e70	add	x27, x27, #0x1
0000000000798e74	add	x26, x26, #0x18
0000000000798e78	b	0x798e34
0000000000798e7c	mov	w0, #0xa
0000000000798e80	mov	x1, x19
0000000000798e84	bl	0x889550 ; symbol stub for: _fputc
0000000000798e88	ldr	x23, [x23, #0x8]
0000000000798e8c	adrp	x8, 576 ; 0x9d8000
0000000000798e90	add	x8, x8, #0x580
0000000000798e94	add	x8, x8, #0x10
0000000000798e98	str	x8, [sp, #0x20]
0000000000798e9c	ldr	x0, [sp, #0x60]
0000000000798ea0	cbz	x0, 0x798eac
0000000000798ea4	str	x0, [sp, #0x68]
0000000000798ea8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000798eac	ldr	x0, [sp, #0x48]
0000000000798eb0	cbz	x0, 0x798ebc
0000000000798eb4	str	x0, [sp, #0x50]
0000000000798eb8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000798ebc	ldr	x0, [sp, #0x30]
0000000000798ec0	cbz	x0, 0x798ecc
0000000000798ec4	str	x0, [sp, #0x38]
0000000000798ec8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000798ecc	cmp	x23, x28
0000000000798ed0	b.ne	0x798d74
0000000000798ed4	mov	w0, #0xa
0000000000798ed8	mov	x1, x19
0000000000798edc	bl	0x889550 ; symbol stub for: _fputc
0000000000798ee0	mov	x0, x19
0000000000798ee4	bl	0x8894e4 ; symbol stub for: _fclose
0000000000798ee8	ldursb	w8, [x29, #-0x51]
0000000000798eec	tbz	w8, #0x1f, 0x798ef8
0000000000798ef0	ldur	x0, [x29, #-0x68]
0000000000798ef4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000798ef8	ldp	x29, x30, [sp, #0xe0]
0000000000798efc	ldp	x20, x19, [sp, #0xd0]
0000000000798f00	ldp	x22, x21, [sp, #0xc0]
0000000000798f04	ldp	x24, x23, [sp, #0xb0]
0000000000798f08	ldp	x26, x25, [sp, #0xa0]
0000000000798f0c	ldp	x28, x27, [sp, #0x90]
0000000000798f10	add	sp, sp, #0xf0
0000000000798f14	ret
0000000000798f18	b	0x798f58
0000000000798f1c	b	0x798f58
0000000000798f20	mov	x19, x0
0000000000798f24	ldr	x0, [sp, #0x48]
0000000000798f28	cbz	x0, 0x798f3c
0000000000798f2c	str	x0, [sp, #0x50]
0000000000798f30	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000798f34	b	0x798f3c
0000000000798f38	mov	x19, x0
0000000000798f3c	ldr	x0, [sp, #0x30]
0000000000798f40	cbz	x0, 0x798f6c
0000000000798f44	str	x0, [sp, #0x38]
0000000000798f48	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000798f4c	b	0x798f6c
0000000000798f50	b	0x798f58
0000000000798f54	b	0x798f60
0000000000798f58	mov	x19, x0
0000000000798f5c	b	0x798f6c
0000000000798f60	mov	x19, x0
0000000000798f64	add	x0, sp, #0x20
; ... (truncated 7 instructions)
```

### `Avoid::Router::rerouteAndCallbackConnectors()`

- **符号原名**：`__ZN5Avoid6Router28rerouteAndCallbackConnectorsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：254 行

```asm
00000000007942ac	sub	sp, sp, #0x1b0
00000000007942b0	stp	x28, x27, [sp, #0x150]
00000000007942b4	stp	x26, x25, [sp, #0x160]
00000000007942b8	stp	x24, x23, [sp, #0x170]
00000000007942bc	stp	x22, x21, [sp, #0x180]
00000000007942c0	stp	x20, x19, [sp, #0x190]
00000000007942c4	stp	x29, x30, [sp, #0x1a0]
00000000007942c8	add	x29, sp, #0x1a0
00000000007942cc	mov	x21, x0
00000000007942d0	sub	x8, x29, #0x70
00000000007942d4	stp	x8, x8, [x29, #-0x70]
00000000007942d8	stur	xzr, [x29, #-0x60]
00000000007942dc	add	x8, x0, #0x188
00000000007942e0	ldr	x9, [x0, #0x190]
00000000007942e4	cmp	x9, x8
00000000007942e8	b.eq	0x794314
00000000007942ec	ldr	x10, [x9, #0x10]
00000000007942f0	cbz	x10, 0x79430c
00000000007942f4	ldrb	w11, [x9, #0x18]
00000000007942f8	cbz	w11, 0x79430c
00000000007942fc	strb	wzr, [x9, #0x18]
0000000000794300	ldrb	w11, [x10, #0x18]
0000000000794304	orr	w11, w11, #0x1
0000000000794308	strb	w11, [x10, #0x18]
000000000079430c	ldr	x9, [x9, #0x8]
0000000000794310	b	0x7942e4
0000000000794314	mov	x0, x21
0000000000794318	bl	__ZN5Avoid6Router26regenerateStaticBuiltGraphEv
000000000079431c	add	x23, x21, #0x20
0000000000794320	ldr	x19, [x21, #0x28]
0000000000794324	cmp	x19, x23
0000000000794328	b.eq	0x79433c
000000000079432c	ldr	x0, [x19, #0x10]
0000000000794330	bl	__ZN5Avoid7ConnRef14freeActivePinsEv
0000000000794334	ldr	x19, [x19, #0x8]
0000000000794338	b	0x794324
000000000079433c	add	x20, x21, #0x1a0
0000000000794340	sub	x8, x29, #0x88
0000000000794344	mov	x0, x20
0000000000794348	bl	__ZN5Avoid17HyperedgeRerouter23calcHyperedgeConnectorsEv
000000000079434c	str	x21, [sp, #0x8]
0000000000794350	ldr	x24, [x21, #0x28]
0000000000794354	cmp	x24, x23
0000000000794358	b.eq	0x794434
000000000079435c	mov	x21, #0x0
0000000000794360	ldr	x8, [sp, #0x8]
0000000000794364	ldr	x22, [x8, #0x30]
0000000000794368	sub	x8, x29, #0x88
000000000079436c	add	x25, x8, #0x8
0000000000794370	sub	x26, x29, #0x70
0000000000794374	ldr	x0, [sp, #0x8]
0000000000794378	mov	w1, #0x3
000000000079437c	mov	x2, x21
0000000000794380	mov	x3, x22
0000000000794384	bl	__ZN5Avoid6Router24performContinuationCheckEjmm
0000000000794388	ldr	x19, [x24, #0x10]
000000000079438c	ldur	x11, [x29, #-0x80]
0000000000794390	cbz	x11, 0x7943d8
0000000000794394	mov	x12, x25
0000000000794398	mov	x8, x11
000000000079439c	mov	x9, x12
00000000007943a0	ldr	x10, [x11, #0x20]
00000000007943a4	add	x11, x11, #0x8
00000000007943a8	cmp	x10, x19
00000000007943ac	csel	x11, x11, x8, lo
00000000007943b0	csel	x12, x12, x8, lo
00000000007943b4	ldr	x11, [x11]
00000000007943b8	cbnz	x11, 0x794398
00000000007943bc	cmp	x12, x25
00000000007943c0	b.eq	0x7943d8
00000000007943c4	cmp	x10, x19
00000000007943c8	csel	x8, x9, x8, lo
00000000007943cc	ldr	x8, [x8, #0x20]
00000000007943d0	cmp	x19, x8
00000000007943d4	b.hs	0x794424
00000000007943d8	mov	x0, x19
00000000007943dc	bl	__ZNK5Avoid7ConnRef13hasFixedRouteEv
00000000007943e0	tbnz	w0, #0x0, 0x794424
00000000007943e4	ldrb	w8, [x19, #0x18]
00000000007943e8	and	w8, w8, #0xfffffffb
00000000007943ec	strb	w8, [x19, #0x18]
00000000007943f0	mov	x0, x19
00000000007943f4	bl	__ZN5Avoid7ConnRef12generatePathEv
00000000007943f8	cbz	w0, 0x794424
00000000007943fc	mov	w0, #0x18
0000000000794400	bl	0x889298 ; symbol stub for: __Znwm
0000000000794404	stp	x26, x19, [x0, #0x8]
0000000000794408	ldur	x8, [x29, #-0x70]
000000000079440c	str	x8, [x0]
0000000000794410	str	x0, [x8, #0x8]
0000000000794414	ldur	x8, [x29, #-0x60]
0000000000794418	add	x8, x8, #0x1
000000000079441c	stur	x0, [x29, #-0x70]
0000000000794420	stur	x8, [x29, #-0x60]
0000000000794424	add	x21, x21, #0x1
0000000000794428	ldr	x24, [x24, #0x8]
000000000079442c	cmp	x24, x23
0000000000794430	b.ne	0x794374
0000000000794434	mov	x0, x20
0000000000794438	bl	__ZN5Avoid17HyperedgeRerouter16performReroutingEv
000000000079443c	ldr	x22, [sp, #0x8]
0000000000794440	mov	x0, x22
0000000000794444	bl	__ZN5Avoid6Router16improveCrossingsEv
0000000000794448	ldrb	w8, [x22, #0x181]
000000000079444c	ldrb	w21, [x22, #0x185]
0000000000794450	orr	w8, w8, w21
0000000000794454	tst	w8, #0xff
0000000000794458	b.eq	0x794478
000000000079445c	add	x19, x22, #0x288
0000000000794460	mov	x0, x19
0000000000794464	bl	__ZN5Avoid17HyperedgeImprover5clearEv
0000000000794468	cmp	w21, #0x0
000000000079446c	cset	w1, ne
0000000000794470	mov	x0, x19
0000000000794474	bl	__ZN5Avoid17HyperedgeImprover7executeEb
0000000000794478	mov	x0, x22
000000000079447c	bl	__ZN5Avoid23improveOrthogonalRoutesEPNS_6RouterE
0000000000794480	add	x0, x22, #0x288
0000000000794484	add	x19, sp, #0xa0
0000000000794488	add	x8, sp, #0xa0
000000000079448c	bl	__ZNK5Avoid17HyperedgeImprover24newAndDeletedObjectListsEv
0000000000794490	add	x21, x19, #0x48
0000000000794494	add	x0, sp, #0x88
0000000000794498	mov	x1, x21
000000000079449c	bl	__ZNSt3__14listIPN5Avoid7ConnRefENS_9allocatorIS3_EEEC2ERKS6_
00000000007944a0	mov	x25, #0x0
00000000007944a4	add	x8, sp, #0xa0
00000000007944a8	add	x22, x8, #0x18
00000000007944ac	add	x9, sp, #0x10
00000000007944b0	add	x26, x9, #0x18
00000000007944b4	add	x23, x8, #0x30
00000000007944b8	add	x27, x9, #0x30
00000000007944bc	add	x28, x9, #0x48
00000000007944c0	add	x24, x8, #0x60
00000000007944c4	add	x19, x9, #0x60
00000000007944c8	mov	x0, x20
00000000007944cc	bl	__ZNK5Avoid17HyperedgeRerouter5countEv
00000000007944d0	cmp	x25, x0
00000000007944d4	b.hs	0x794560
00000000007944d8	add	x8, sp, #0x10
00000000007944dc	mov	x0, x20
00000000007944e0	mov	x1, x25
00000000007944e4	bl	__ZNK5Avoid17HyperedgeRerouter24newAndDeletedObjectListsEm
00000000007944e8	add	x0, sp, #0xa0
00000000007944ec	add	x1, sp, #0x10
00000000007944f0	bl	__ZNSt3__14listIPN5Avoid11JunctionRefENS_9allocatorIS3_EEE13__move_assignERS6_NS_17integral_constantIbLb1EEE
00000000007944f4	mov	x0, x22
00000000007944f8	mov	x1, x26
00000000007944fc	bl	__ZNSt3__14listIPN5Avoid7ConnRefENS_9allocatorIS3_EEE13__move_assignERS6_NS_17integral_constantIbLb1EEE
0000000000794500	mov	x0, x23
0000000000794504	mov	x1, x27
0000000000794508	bl	__ZNSt3__14listIPN5Avoid11JunctionRefENS_9allocatorIS3_EEE13__move_assignERS6_NS_17integral_constantIbLb1EEE
000000000079450c	mov	x0, x21
0000000000794510	mov	x1, x28
0000000000794514	bl	__ZNSt3__14listIPN5Avoid7ConnRefENS_9allocatorIS3_EEE13__move_assignERS6_NS_17integral_constantIbLb1EEE
0000000000794518	mov	x0, x24
000000000079451c	mov	x1, x19
0000000000794520	bl	__ZNSt3__14listIPN5Avoid7ConnRefENS_9allocatorIS3_EEE13__move_assignERS6_NS_17integral_constantIbLb1EEE
0000000000794524	mov	x0, x19
0000000000794528	bl	__ZNSt3__110__list_impIPN5Avoid7ConnRefENS_9allocatorIS3_EEE5clearEv
000000000079452c	mov	x0, x28
0000000000794530	bl	__ZNSt3__110__list_impIPN5Avoid7ConnRefENS_9allocatorIS3_EEE5clearEv
0000000000794534	mov	x0, x27
0000000000794538	bl	__ZNSt3__110__list_impIPN5Avoid11JunctionRefENS_9allocatorIS3_EEE5clearEv
000000000079453c	mov	x0, x26
0000000000794540	bl	__ZNSt3__110__list_impIPN5Avoid7ConnRefENS_9allocatorIS3_EEE5clearEv
0000000000794544	add	x0, sp, #0x10
0000000000794548	bl	__ZNSt3__110__list_impIPN5Avoid11JunctionRefENS_9allocatorIS3_EEE5clearEv
000000000079454c	add	x0, sp, #0x88
0000000000794550	mov	x1, x21
0000000000794554	bl	__ZNSt3__14listIPN5Avoid7ConnRefENS_9allocatorIS3_EEE5mergeINS_6__lessIvvEEEEvRS6_T_
0000000000794558	add	x25, x25, #0x1
000000000079455c	b	0x7944c8
0000000000794560	ldur	x19, [x29, #-0x68]
0000000000794564	sub	x20, x29, #0x70
0000000000794568	cmp	x19, x20
000000000079456c	b.eq	0x7945bc
0000000000794570	add	x25, sp, #0x88
0000000000794574	ldr	x0, [x19, #0x10]
0000000000794578	ldr	x8, [sp, #0x90]
000000000079457c	cmp	x8, x25
0000000000794580	b.eq	0x7945a0
0000000000794584	ldr	x9, [x8, #0x10]
0000000000794588	cmp	x9, x0
000000000079458c	b.eq	0x794598
0000000000794590	ldr	x8, [x8, #0x8]
0000000000794594	b	0x79457c
0000000000794598	cmp	x8, x25
000000000079459c	b.ne	0x7945b0
00000000007945a0	ldrb	w8, [x0, #0x18]
00000000007945a4	orr	w8, w8, #0x4
00000000007945a8	strb	w8, [x0, #0x18]
00000000007945ac	bl	__ZN5Avoid7ConnRef15performCallbackEv
00000000007945b0	ldr	x19, [x19, #0x8]
00000000007945b4	cmp	x19, x20
00000000007945b8	b.ne	0x794574
00000000007945bc	ldr	x0, [sp, #0x8]
00000000007945c0	mov	w1, #0x8
00000000007945c4	mov	w2, #0x1
00000000007945c8	mov	w3, #0x1
00000000007945cc	bl	__ZN5Avoid6Router24performContinuationCheckEjmm
00000000007945d0	add	x0, sp, #0x88
00000000007945d4	bl	__ZNSt3__110__list_impIPN5Avoid7ConnRefENS_9allocatorIS3_EEE5clearEv
00000000007945d8	mov	x0, x24
00000000007945dc	bl	__ZNSt3__110__list_impIPN5Avoid7ConnRefENS_9allocatorIS3_EEE5clearEv
00000000007945e0	mov	x0, x21
00000000007945e4	bl	__ZNSt3__110__list_impIPN5Avoid7ConnRefENS_9allocatorIS3_EEE5clearEv
00000000007945e8	mov	x0, x23
00000000007945ec	bl	__ZNSt3__110__list_impIPN5Avoid11JunctionRefENS_9allocatorIS3_EEE5clearEv
00000000007945f0	mov	x0, x22
00000000007945f4	bl	__ZNSt3__110__list_impIPN5Avoid7ConnRefENS_9allocatorIS3_EEE5clearEv
00000000007945f8	add	x0, sp, #0xa0
00000000007945fc	bl	__ZNSt3__110__list_impIPN5Avoid11JunctionRefENS_9allocatorIS3_EEE5clearEv
0000000000794600	ldur	x1, [x29, #-0x80]
0000000000794604	sub	x0, x29, #0x88
0000000000794608	bl	__ZNSt3__16__treeIPN5Avoid7ConnRefENS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000079460c	sub	x0, x29, #0x70
0000000000794610	bl	__ZNSt3__110__list_impIPN5Avoid7ConnRefENS_9allocatorIS3_EEE5clearEv
0000000000794614	ldp	x29, x30, [sp, #0x1a0]
0000000000794618	ldp	x20, x19, [sp, #0x190]
000000000079461c	ldp	x22, x21, [sp, #0x180]
0000000000794620	ldp	x24, x23, [sp, #0x170]
0000000000794624	ldp	x26, x25, [sp, #0x160]
0000000000794628	ldp	x28, x27, [sp, #0x150]
000000000079462c	add	sp, sp, #0x1b0
0000000000794630	ret
0000000000794634	b	0x794674
0000000000794638	mov	x19, x0
000000000079463c	b	0x794680
0000000000794640	b	0x794660
0000000000794644	b	0x794668
0000000000794648	b	0x794668
000000000079464c	b	0x794660
0000000000794650	b	0x794660
0000000000794654	b	0x794660
0000000000794658	b	0x794674
000000000079465c	b	0x794660
0000000000794660	mov	x19, x0
0000000000794664	b	0x794688
0000000000794668	mov	x19, x0
000000000079466c	b	0x794694
0000000000794670	b	0x794674
0000000000794674	mov	x19, x0
0000000000794678	add	x0, sp, #0x88
000000000079467c	bl	__ZNSt3__110__list_impIPN5Avoid7ConnRefENS_9allocatorIS3_EEE5clearEv
0000000000794680	add	x0, sp, #0xa0
0000000000794684	bl	__ZN5Avoid33HyperedgeNewAndDeletedObjectListsD1Ev
0000000000794688	ldur	x1, [x29, #-0x80]
000000000079468c	sub	x0, x29, #0x88
0000000000794690	bl	__ZNSt3__16__treeIPN5Avoid7ConnRefENS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
; ... (truncated 4 instructions)
```

### `Avoid::IncSolver::constraintGraphIsCyclic(unsigned int, Avoid::Variable* const*)`

- **符号原名**：`__ZN5Avoid9IncSolver23constraintGraphIsCyclicEjPKPNS_8VariableE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：248 行

```asm
00000000007819f0	sub	sp, sp, #0xb0
00000000007819f4	stp	x28, x27, [sp, #0x50]
00000000007819f8	stp	x26, x25, [sp, #0x60]
00000000007819fc	stp	x24, x23, [sp, #0x70]
0000000000781a00	stp	x22, x21, [sp, #0x80]
0000000000781a04	stp	x20, x19, [sp, #0x90]
0000000000781a08	stp	x29, x30, [sp, #0xa0]
0000000000781a0c	add	x29, sp, #0xa0
0000000000781a10	stp	xzr, xzr, [sp, #0x30]
0000000000781a14	add	x8, sp, #0x28
0000000000781a18	add	x8, x8, #0x8
0000000000781a1c	stp	xzr, x8, [sp, #0x20]
0000000000781a20	stp	xzr, xzr, [sp, #0x10]
0000000000781a24	cbz	w1, 0x781d30
0000000000781a28	mov	x19, x2
0000000000781a2c	mov	x24, #0x0
0000000000781a30	add	x8, sp, #0x10
0000000000781a34	add	x20, x8, #0x10
0000000000781a38	mov	w23, w1
0000000000781a3c	mov	x25, #0x7ffffffffffffff8
0000000000781a40	mov	x26, #0x1fffffffffffffff
0000000000781a44	adrp	x21, 547 ; 0x9a4000
0000000000781a48	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000781a4c	mov	w0, #0x30
0000000000781a50	bl	0x889298 ; symbol stub for: __Znwm
0000000000781a54	mov	x22, x0
0000000000781a58	mov	x8, x0
0000000000781a5c	str	xzr, [x8, #0x8]!
0000000000781a60	str	x8, [x0]
0000000000781a64	mov	x8, x0
0000000000781a68	str	xzr, [x8, #0x20]!
0000000000781a6c	str	xzr, [x0, #0x28]
0000000000781a70	stp	xzr, x8, [x0, #0x10]
0000000000781a74	ldp	x8, x9, [sp, #0x18]
0000000000781a78	cmp	x8, x9
0000000000781a7c	b.eq	0x781a8c
0000000000781a80	str	x22, [x8], #0x8
0000000000781a84	str	x8, [sp, #0x18]
0000000000781a88	b	0x781b10
0000000000781a8c	ldr	x9, [sp, #0x10]
0000000000781a90	sub	x8, x8, x9
0000000000781a94	asr	x27, x8, #3
0000000000781a98	add	x9, x27, #0x1
0000000000781a9c	lsr	x10, x9, #61
0000000000781aa0	cbnz	x10, 0x781d8c
0000000000781aa4	asr	x10, x8, #2
0000000000781aa8	cmp	x10, x9
0000000000781aac	csel	x9, x10, x9, hi
0000000000781ab0	cmp	x8, x25
0000000000781ab4	csel	x1, x9, x26, lo
0000000000781ab8	cbz	x1, 0x781ac8
0000000000781abc	mov	x0, x20
0000000000781ac0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid4nodeEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000781ac4	b	0x781acc
0000000000781ac8	mov	x0, #0x0
0000000000781acc	add	x9, x0, x27, lsl #3
0000000000781ad0	mov	x10, x9
0000000000781ad4	str	x22, [x10], #0x8
0000000000781ad8	ldp	x11, x8, [sp, #0x10]
0000000000781adc	cmp	x8, x11
0000000000781ae0	b.eq	0x781af8
0000000000781ae4	ldr	x12, [x8, #-0x8]!
0000000000781ae8	str	x12, [x9, #-0x8]!
0000000000781aec	cmp	x8, x11
0000000000781af0	b.ne	0x781ae4
0000000000781af4	ldr	x8, [sp, #0x10]
0000000000781af8	add	x11, x0, x1, lsl #3
0000000000781afc	stp	x9, x10, [sp, #0x10]
0000000000781b00	str	x11, [sp, #0x20]
0000000000781b04	cbz	x8, 0x781b10
0000000000781b08	mov	x0, x8
0000000000781b0c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000781b10	add	x1, x19, x24, lsl #3
0000000000781b14	str	x1, [sp, #0x48]
0000000000781b18	add	x0, sp, #0x28
0000000000781b1c	add	x3, sp, #0x48
0000000000781b20	add	x4, sp, #0x8
0000000000781b24	mov	x2, x21
0000000000781b28	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid8VariableEPNS2_4nodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
0000000000781b2c	str	x22, [x0, #0x28]
0000000000781b30	add	x24, x24, #0x1
0000000000781b34	cmp	x24, x23
0000000000781b38	b.ne	0x781a4c
0000000000781b3c	mov	x24, #0x0
0000000000781b40	adrp	x20, 547 ; 0x9a4000
0000000000781b44	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000781b48	add	x25, sp, #0x8
0000000000781b4c	add	x21, x19, x24, lsl #3
0000000000781b50	ldr	x8, [x21]
0000000000781b54	ldr	x26, [x8, #0x40]
0000000000781b58	ldr	x9, [x8, #0x48]
0000000000781b5c	cmp	x26, x9
0000000000781b60	b.eq	0x781bc8
0000000000781b64	ldr	x8, [x26]
0000000000781b68	ldr	x8, [x8]
0000000000781b6c	str	x8, [sp, #0x8]
0000000000781b70	str	x21, [sp, #0x48]
0000000000781b74	add	x0, sp, #0x28
0000000000781b78	add	x3, sp, #0x48
0000000000781b7c	add	x4, sp, #0x40
0000000000781b80	mov	x1, x21
0000000000781b84	mov	x2, x20
0000000000781b88	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid8VariableEPNS2_4nodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
0000000000781b8c	ldr	x22, [x0, #0x28]
0000000000781b90	str	x25, [sp, #0x48]
0000000000781b94	add	x0, sp, #0x28
0000000000781b98	add	x1, sp, #0x8
0000000000781b9c	add	x3, sp, #0x48
0000000000781ba0	add	x4, sp, #0x40
0000000000781ba4	mov	x2, x20
0000000000781ba8	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid8VariableEPNS2_4nodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
0000000000781bac	add	x1, x0, #0x28
0000000000781bb0	mov	x0, x22
0000000000781bb4	mov	x2, x1
0000000000781bb8	bl	__ZNSt3__16__treeIPN5Avoid4nodeENS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000781bbc	add	x26, x26, #0x8
0000000000781bc0	ldr	x8, [x21]
0000000000781bc4	b	0x781b58
0000000000781bc8	ldr	x22, [x8, #0x58]
0000000000781bcc	ldr	x8, [x8, #0x60]
0000000000781bd0	cmp	x22, x8
0000000000781bd4	b.eq	0x781c3c
0000000000781bd8	ldr	x8, [x22]
0000000000781bdc	ldr	x8, [x8, #0x8]
0000000000781be0	str	x8, [sp, #0x8]
0000000000781be4	str	x21, [sp, #0x48]
0000000000781be8	add	x0, sp, #0x28
0000000000781bec	add	x3, sp, #0x48
0000000000781bf0	add	x4, sp, #0x40
0000000000781bf4	mov	x1, x21
0000000000781bf8	mov	x2, x20
0000000000781bfc	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid8VariableEPNS2_4nodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
0000000000781c00	ldr	x26, [x0, #0x28]
0000000000781c04	str	x25, [sp, #0x48]
0000000000781c08	add	x0, sp, #0x28
0000000000781c0c	add	x1, sp, #0x8
0000000000781c10	add	x3, sp, #0x48
0000000000781c14	add	x4, sp, #0x40
0000000000781c18	mov	x2, x20
0000000000781c1c	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid8VariableEPNS2_4nodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
0000000000781c20	add	x1, x0, #0x28
0000000000781c24	add	x0, x26, #0x18
0000000000781c28	mov	x2, x1
0000000000781c2c	bl	__ZNSt3__16__treeIPN5Avoid4nodeENS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000781c30	add	x22, x22, #0x8
0000000000781c34	ldr	x8, [x21]
0000000000781c38	b	0x781bcc
0000000000781c3c	add	x24, x24, #0x1
0000000000781c40	cmp	x24, x23
0000000000781c44	b.ne	0x781b4c
0000000000781c48	b	0x781d30
0000000000781c4c	str	xzr, [sp, #0x48]
0000000000781c50	cmp	x0, x8
0000000000781c54	b.eq	0x781c7c
0000000000781c58	mov	x20, x0
0000000000781c5c	ldr	x19, [x20]
0000000000781c60	str	x19, [sp, #0x48]
0000000000781c64	ldr	x9, [x19, #0x10]
0000000000781c68	cbz	x9, 0x781c84
0000000000781c6c	add	x20, x20, #0x8
0000000000781c70	cmp	x20, x8
0000000000781c74	b.ne	0x781c5c
0000000000781c78	b	0x781d4c
0000000000781c7c	mov	x19, #0x0
0000000000781c80	mov	x20, x0
0000000000781c84	cmp	x20, x8
0000000000781c88	b.eq	0x781d4c
0000000000781c8c	add	x1, x20, #0x8
0000000000781c90	subs	x21, x8, x1
0000000000781c94	b.eq	0x781ca8
0000000000781c98	mov	x0, x20
0000000000781c9c	mov	x2, x21
0000000000781ca0	bl	0x889694 ; symbol stub for: _memmove
0000000000781ca4	ldr	x19, [sp, #0x48]
0000000000781ca8	add	x8, x20, x21
0000000000781cac	str	x8, [sp, #0x18]
0000000000781cb0	ldr	x20, [x19, #0x18]
0000000000781cb4	add	x8, x19, #0x20
0000000000781cb8	cmp	x20, x8
0000000000781cbc	b.eq	0x781d10
0000000000781cc0	ldr	x0, [x20, #0x20]
0000000000781cc4	add	x1, sp, #0x48
0000000000781cc8	bl	__ZNSt3__16__treeIPN5Avoid4nodeENS_4lessIS3_EENS_9allocatorIS3_EEE14__erase_uniqueIS3_EEmRKT_
0000000000781ccc	ldr	x9, [x20, #0x8]
0000000000781cd0	cbz	x9, 0x781ce4
0000000000781cd4	mov	x8, x9
0000000000781cd8	ldr	x9, [x9]
0000000000781cdc	cbnz	x9, 0x781cd4
0000000000781ce0	b	0x781cf8
0000000000781ce4	ldr	x8, [x20, #0x10]
0000000000781ce8	ldr	x9, [x8]
0000000000781cec	cmp	x9, x20
0000000000781cf0	mov	x20, x8
0000000000781cf4	b.ne	0x781ce4
0000000000781cf8	ldr	x19, [sp, #0x48]
0000000000781cfc	add	x9, x19, #0x20
0000000000781d00	mov	x20, x8
0000000000781d04	cmp	x8, x9
0000000000781d08	b.ne	0x781cc0
0000000000781d0c	cbz	x19, 0x781d30
0000000000781d10	add	x0, x19, #0x18
0000000000781d14	ldr	x1, [x19, #0x20]
0000000000781d18	bl	__ZNSt3__16__treeIPN5Avoid4nodeENS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000781d1c	ldr	x1, [x19, #0x8]
0000000000781d20	mov	x0, x19
0000000000781d24	bl	__ZNSt3__16__treeIPN5Avoid4nodeENS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000781d28	mov	x0, x19
0000000000781d2c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000781d30	ldp	x0, x8, [sp, #0x10]
0000000000781d34	cmp	x8, x0
0000000000781d38	b.ne	0x781c4c
0000000000781d3c	mov	w19, #0x0
0000000000781d40	mov	x0, x8
0000000000781d44	cbnz	x0, 0x781d54
0000000000781d48	b	0x781d5c
0000000000781d4c	mov	w19, #0x1
0000000000781d50	cbz	x0, 0x781d5c
0000000000781d54	str	x0, [sp, #0x18]
0000000000781d58	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000781d5c	ldr	x1, [sp, #0x30]
0000000000781d60	add	x0, sp, #0x28
0000000000781d64	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid8VariableEPNS2_4nodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000781d68	mov	x0, x19
0000000000781d6c	ldp	x29, x30, [sp, #0xa0]
0000000000781d70	ldp	x20, x19, [sp, #0x90]
0000000000781d74	ldp	x22, x21, [sp, #0x80]
0000000000781d78	ldp	x24, x23, [sp, #0x70]
0000000000781d7c	ldp	x26, x25, [sp, #0x60]
0000000000781d80	ldp	x28, x27, [sp, #0x50]
0000000000781d84	add	sp, sp, #0xb0
0000000000781d88	ret
0000000000781d8c	add	x0, sp, #0x10
0000000000781d90	bl	__ZNKSt3__16vectorIPN5Avoid4nodeENS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
0000000000781d94	brk	#0x1
0000000000781d98	b	0x781da8
0000000000781d9c	b	0x781da8
0000000000781da0	b	0x781da8
0000000000781da4	b	0x781da8
0000000000781da8	mov	x19, x0
0000000000781dac	ldr	x0, [sp, #0x10]
0000000000781db0	cbz	x0, 0x781dbc
0000000000781db4	str	x0, [sp, #0x18]
0000000000781db8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000781dbc	ldr	x1, [sp, #0x30]
0000000000781dc0	add	x0, sp, #0x28
0000000000781dc4	bl	__ZNSt3__16__treeINS_12__value_typeIPN5Avoid8VariableEPNS2_4nodeEEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000781dc8	mov	x0, x19
0000000000781dcc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Avoid::PtOrder::sort(unsigned long)`

- **符号原名**：`__ZN5Avoid7PtOrder4sortEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：248 行

```asm
000000000079e570	sub	sp, sp, #0xe0
000000000079e574	stp	x28, x27, [sp, #0x80]
000000000079e578	stp	x26, x25, [sp, #0x90]
000000000079e57c	stp	x24, x23, [sp, #0xa0]
000000000079e580	stp	x22, x21, [sp, #0xb0]
000000000079e584	stp	x20, x19, [sp, #0xc0]
000000000079e588	stp	x29, x30, [sp, #0xd0]
000000000079e58c	add	x29, sp, #0xd0
000000000079e590	mov	x20, x1
000000000079e594	mov	x21, x0
000000000079e598	mov	w8, #0x1
000000000079e59c	strb	w8, [x0, x1]
000000000079e5a0	mov	w8, #0x18
000000000079e5a4	madd	x8, x1, x8, x0
000000000079e5a8	ldr	x22, [x8, #0x8]!
000000000079e5ac	str	x8, [sp, #0x8]
000000000079e5b0	ldr	x24, [x8, #0x8]
000000000079e5b4	subs	x8, x24, x22
000000000079e5b8	asr	x19, x8, #4
000000000079e5bc	add	x0, sp, #0x68
000000000079e5c0	mov	x1, x19
000000000079e5c4	bl	__ZNSt3__16vectorINS0_IbNS_9allocatorIbEEEENS1_IS3_EEEC2Em
000000000079e5c8	str	x22, [sp, #0x10]
000000000079e5cc	cmp	x24, x22
000000000079e5d0	b.eq	0x79e604
000000000079e5d4	mov	x22, #0x0
000000000079e5d8	cmp	x19, #0x1
000000000079e5dc	csinc	x23, x19, xzr, hi
000000000079e5e0	ldr	x8, [sp, #0x68]
000000000079e5e4	add	x0, x8, x22
000000000079e5e8	strb	wzr, [sp, #0x20]
000000000079e5ec	add	x2, sp, #0x20
000000000079e5f0	mov	x1, x19
000000000079e5f4	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEE6assignEmRKb
000000000079e5f8	add	x22, x22, #0x18
000000000079e5fc	subs	x23, x23, #0x1
000000000079e600	b.ne	0x79e5e0
000000000079e604	add	x0, sp, #0x50
000000000079e608	mov	x1, x19
000000000079e60c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
000000000079e610	movi.2d	v0, #0000000000000000
000000000079e614	stp	q0, q0, [sp, #0x30]
000000000079e618	str	q0, [sp, #0x20]
000000000079e61c	mov	w8, #0x18
000000000079e620	madd	x9, x20, x8, x21
000000000079e624	add	x8, x9, #0x38
000000000079e628	ldr	x9, [x9, #0x40]
000000000079e62c	cmp	x9, x8
000000000079e630	b.eq	0x79e670
000000000079e634	ldr	x10, [sp, #0x68]
000000000079e638	mov	w11, #0x18
000000000079e63c	mov	w12, #0x1
000000000079e640	ldp	x13, x14, [x9, #0x10]
000000000079e644	mul	x13, x13, x11
000000000079e648	ldr	x13, [x10, x13]
000000000079e64c	lsr	x15, x14, #3
000000000079e650	and	x15, x15, #0x1ffffffffffffff8
000000000079e654	ldr	x16, [x13, x15]
000000000079e658	lsl	x14, x12, x14
000000000079e65c	orr	x14, x16, x14
000000000079e660	str	x14, [x13, x15]
000000000079e664	ldr	x9, [x9, #0x8]
000000000079e668	cmp	x9, x8
000000000079e66c	b.ne	0x79e640
000000000079e670	str	xzr, [sp, #0x18]
000000000079e674	ldp	x23, x8, [sp, #0x8]
000000000079e678	cmp	x24, x8
000000000079e67c	b.eq	0x79e6e8
000000000079e680	mov	x8, #0x0
000000000079e684	cmp	x19, #0x1
000000000079e688	csinc	x25, x19, xzr, hi
000000000079e68c	mov	w26, #0x1
000000000079e690	mov	w9, #0x0
000000000079e694	ldr	x10, [sp, #0x68]
000000000079e698	lsr	x11, x8, #6
000000000079e69c	lsl	x12, x26, x8
000000000079e6a0	mov	x13, x25
000000000079e6a4	ldr	x14, [x10], #0x18
000000000079e6a8	ldr	x14, [x14, x11, lsl #3]
000000000079e6ac	tst	x14, x12
000000000079e6b0	cinc	w9, w9, ne
000000000079e6b4	subs	x13, x13, #0x1
000000000079e6b8	b.ne	0x79e6a4
000000000079e6bc	ldr	x10, [sp, #0x50]
000000000079e6c0	str	w9, [x10, x8, lsl #2]
000000000079e6c4	cbnz	w9, 0x79e6d8
000000000079e6c8	add	x0, sp, #0x20
000000000079e6cc	add	x1, sp, #0x18
000000000079e6d0	bl	__ZNSt3__15dequeImNS_9allocatorImEEE9push_backERKm
000000000079e6d4	ldr	x8, [sp, #0x18]
000000000079e6d8	add	x8, x8, #0x1
000000000079e6dc	str	x8, [sp, #0x18]
000000000079e6e0	cmp	x8, x19
000000000079e6e4	b.lo	0x79e690
000000000079e6e8	ldr	x8, [sp, #0x48]
000000000079e6ec	cbz	x8, 0x79e8b0
000000000079e6f0	mov	w25, #0x18
000000000079e6f4	madd	x9, x20, x25, x21
000000000079e6f8	add	x20, x9, #0x68
000000000079e6fc	add	x26, x9, #0x70
000000000079e700	add	x21, x9, #0x78
000000000079e704	mov	w27, #0x1
000000000079e708	ldr	x9, [sp, #0x28]
000000000079e70c	ldr	x10, [sp, #0x40]
000000000079e710	lsr	x11, x10, #6
000000000079e714	and	x11, x11, #0x3fffffffffffff8
000000000079e718	ldr	x11, [x9, x11]
000000000079e71c	and	x12, x10, #0x1ff
000000000079e720	ldr	x28, [x11, x12, lsl #3]
000000000079e724	sub	x8, x8, #0x1
000000000079e728	add	x10, x10, #0x1
000000000079e72c	stp	x10, x8, [sp, #0x40]
000000000079e730	cmp	x10, #0x400
000000000079e734	b.lo	0x79e758
000000000079e738	ldr	x0, [x9]
000000000079e73c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079e740	ldr	x8, [sp, #0x28]
000000000079e744	ldr	x9, [sp, #0x40]
000000000079e748	add	x8, x8, #0x8
000000000079e74c	sub	x9, x9, #0x200
000000000079e750	str	x8, [sp, #0x28]
000000000079e754	str	x9, [sp, #0x40]
000000000079e758	ldr	x8, [x23]
000000000079e75c	add	x22, x8, x28, lsl #4
000000000079e760	ldr	x8, [x26]
000000000079e764	ldr	x9, [x21]
000000000079e768	cmp	x8, x9
000000000079e76c	b.eq	0x79e780
000000000079e770	ldr	q0, [x22]
000000000079e774	str	q0, [x8], #0x10
000000000079e778	str	x8, [x26]
000000000079e77c	b	0x79e834
000000000079e780	ldr	x9, [x20]
000000000079e784	sub	x8, x8, x9
000000000079e788	asr	x23, x8, #4
000000000079e78c	add	x9, x23, #0x1
000000000079e790	lsr	x10, x9, #60
000000000079e794	cbnz	x10, 0x79e8f8
000000000079e798	asr	x10, x8, #3
000000000079e79c	cmp	x10, x9
000000000079e7a0	csel	x9, x10, x9, hi
000000000079e7a4	mov	x10, #0x7ffffffffffffff0
000000000079e7a8	cmp	x8, x10
000000000079e7ac	mov	x8, #0xfffffffffffffff
000000000079e7b0	csel	x1, x9, x8, lo
000000000079e7b4	cbz	x1, 0x79e7c4
000000000079e7b8	mov	x0, x21
000000000079e7bc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIPN5Avoid5PointEPNS3_7ConnRefEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSC_m
000000000079e7c0	b	0x79e7c8
000000000079e7c4	mov	x0, #0x0
000000000079e7c8	add	x9, x0, x23, lsl #4
000000000079e7cc	ldr	q0, [x22]
000000000079e7d0	str	q0, [x9]
000000000079e7d4	ldr	x8, [x26]
000000000079e7d8	ldr	x11, [x20]
000000000079e7dc	mov	x10, x9
000000000079e7e0	cmp	x8, x11
000000000079e7e4	b.eq	0x79e810
000000000079e7e8	ldr	x23, [sp, #0x8]
000000000079e7ec	ldur	q0, [x8, #-0x10]
000000000079e7f0	stur	q0, [x10, #-0x10]
000000000079e7f4	sub	x10, x10, #0x10
000000000079e7f8	sub	x12, x8, #0x10
000000000079e7fc	mov	x8, x12
000000000079e800	cmp	x12, x11
000000000079e804	b.ne	0x79e7ec
000000000079e808	ldr	x8, [x20]
000000000079e80c	b	0x79e814
000000000079e810	ldr	x23, [sp, #0x8]
000000000079e814	add	x11, x0, x1, lsl #4
000000000079e818	str	x10, [x20]
000000000079e81c	add	x9, x9, #0x10
000000000079e820	str	x9, [x26]
000000000079e824	str	x11, [x21]
000000000079e828	cbz	x8, 0x79e834
000000000079e82c	mov	x0, x8
000000000079e830	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079e834	str	xzr, [sp, #0x18]
000000000079e838	ldr	x8, [sp, #0x10]
000000000079e83c	cmp	x24, x8
000000000079e840	b.eq	0x79e8a8
000000000079e844	mov	x8, #0x0
000000000079e848	ldr	x9, [sp, #0x68]
000000000079e84c	mul	x10, x28, x25
000000000079e850	ldr	x9, [x9, x10]
000000000079e854	lsr	x10, x8, #6
000000000079e858	lsl	x11, x27, x8
000000000079e85c	ldr	x12, [x9, x10, lsl #3]
000000000079e860	tst	x12, x11
000000000079e864	b.eq	0x79e898
000000000079e868	bic	x8, x12, x11
000000000079e86c	str	x8, [x9, x10, lsl #3]
000000000079e870	ldr	x8, [sp, #0x18]
000000000079e874	ldr	x9, [sp, #0x50]
000000000079e878	ldr	w10, [x9, x8, lsl #2]
000000000079e87c	subs	w10, w10, #0x1
000000000079e880	str	w10, [x9, x8, lsl #2]
000000000079e884	b.ne	0x79e898
000000000079e888	add	x0, sp, #0x20
000000000079e88c	add	x1, sp, #0x18
000000000079e890	bl	__ZNSt3__15dequeImNS_9allocatorImEEE9push_backERKm
000000000079e894	ldr	x8, [sp, #0x18]
000000000079e898	add	x8, x8, #0x1
000000000079e89c	str	x8, [sp, #0x18]
000000000079e8a0	cmp	x8, x19
000000000079e8a4	b.lo	0x79e848
000000000079e8a8	ldr	x8, [sp, #0x48]
000000000079e8ac	cbnz	x8, 0x79e708
000000000079e8b0	add	x0, sp, #0x20
000000000079e8b4	bl	__ZNSt3__15dequeImNS_9allocatorImEEED2B8ue170006Ev
000000000079e8b8	ldr	x0, [sp, #0x50]
000000000079e8bc	cbz	x0, 0x79e8c8
000000000079e8c0	str	x0, [sp, #0x58]
000000000079e8c4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079e8c8	add	x8, sp, #0x68
000000000079e8cc	str	x8, [sp, #0x20]
000000000079e8d0	add	x0, sp, #0x20
000000000079e8d4	bl	__ZNSt3__16vectorINS0_IbNS_9allocatorIbEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
000000000079e8d8	ldp	x29, x30, [sp, #0xd0]
000000000079e8dc	ldp	x20, x19, [sp, #0xc0]
000000000079e8e0	ldp	x22, x21, [sp, #0xb0]
000000000079e8e4	ldp	x24, x23, [sp, #0xa0]
000000000079e8e8	ldp	x26, x25, [sp, #0x90]
000000000079e8ec	ldp	x28, x27, [sp, #0x80]
000000000079e8f0	add	sp, sp, #0xe0
000000000079e8f4	ret
000000000079e8f8	mov	x0, x20
000000000079e8fc	bl	__ZNKSt3__16vectorINS_4pairIPN5Avoid5PointEPNS2_7ConnRefEEENS_9allocatorIS7_EEE20__throw_length_errorB8ue170006Ev
000000000079e900	brk	#0x1
000000000079e904	b	0x79e914
000000000079e908	b	0x79e91c
000000000079e90c	b	0x79e91c
000000000079e910	b	0x79e91c
000000000079e914	mov	x19, x0
000000000079e918	b	0x79e938
000000000079e91c	mov	x19, x0
000000000079e920	add	x0, sp, #0x20
000000000079e924	bl	__ZNSt3__15dequeImNS_9allocatorImEEED2B8ue170006Ev
000000000079e928	ldr	x0, [sp, #0x50]
000000000079e92c	cbz	x0, 0x79e938
000000000079e930	str	x0, [sp, #0x58]
000000000079e934	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079e938	add	x8, sp, #0x68
000000000079e93c	str	x8, [sp, #0x20]
000000000079e940	add	x0, sp, #0x20
000000000079e944	bl	__ZNSt3__16vectorINS0_IbNS_9allocatorIbEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
000000000079e948	mov	x0, x19
000000000079e94c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Avoid::ShapeRef::transformConnectionPinPositions(Avoid::ShapeTransformationType)`

- **符号原名**：`__ZN5Avoid8ShapeRef31transformConnectionPinPositionsENS_23ShapeTransformationTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：246 行

```asm
000000000076994c	sub	sp, sp, #0xc0
0000000000769950	stp	d13, d12, [sp, #0x30]
0000000000769954	stp	d11, d10, [sp, #0x40]
0000000000769958	stp	d9, d8, [sp, #0x50]
000000000076995c	stp	x28, x27, [sp, #0x60]
0000000000769960	stp	x26, x25, [sp, #0x70]
0000000000769964	stp	x24, x23, [sp, #0x80]
0000000000769968	stp	x22, x21, [sp, #0x90]
000000000076996c	stp	x20, x19, [sp, #0xa0]
0000000000769970	stp	x29, x30, [sp, #0xb0]
0000000000769974	add	x29, sp, #0xb0
0000000000769978	ldr	x25, [x0, #0xa8]
000000000076997c	add	x22, x0, #0xb0
0000000000769980	cmp	x25, x22
0000000000769984	b.eq	0x769cf8
0000000000769988	mov	x19, x1
000000000076998c	mov	x20, x0
0000000000769990	mov	x23, sp
0000000000769994	mov	w24, w1
0000000000769998	fmov	d8, #-1.00000000
000000000076999c	adrp	x26, 516 ; 0x96d000
00000000007699a0	add	x26, x26, #0x420
00000000007699a4	fmov	d9, #-0.50000000
00000000007699a8	fmov	d10, #0.50000000
00000000007699ac	adrp	x27, 516 ; 0x96d000
00000000007699b0	add	x27, x27, #0x41b
00000000007699b4	ldr	x21, [x25, #0x20]
00000000007699b8	ldrb	w8, [x21, #0x68]
00000000007699bc	cbz	w8, 0x7699f4
00000000007699c0	ldp	d0, d1, [x21, #0x20]
00000000007699c4	fadd	d0, d0, d9
00000000007699c8	fadd	d2, d1, d9
00000000007699cc	cmp	w19, #0x4
00000000007699d0	b.hi	0x769a5c
00000000007699d4	adr	x8, #16
00000000007699d8	ldrb	w9, [x27, x24]
00000000007699dc	add	x8, x8, x9, lsl #2
00000000007699e0	br	x8
00000000007699e4	fmov	d1, d0
00000000007699e8	fneg	d0, d2
00000000007699ec	mov	w8, #0x3
00000000007699f0	b	0x769a9c
00000000007699f4	ldr	x8, [x21, #0x8]
00000000007699f8	add	x0, x8, #0x18
00000000007699fc	mov	x8, sp
0000000000769a00	movi	d0, #0000000000000000
0000000000769a04	bl	__ZNK5Avoid16PolygonInterface17offsetBoundingBoxEd
0000000000769a08	cmp	w19, #0x4
0000000000769a0c	b.hi	0x769be0
0000000000769a10	adr	x8, #16
0000000000769a14	ldrb	w9, [x26, x24]
0000000000769a18	add	x8, x8, x9, lsl #2
0000000000769a1c	br	x8
0000000000769a20	ldp	d0, d11, [x21, #0x20]
0000000000769a24	str	d0, [x21, #0x28]
0000000000769a28	fmov	d0, #-1.00000000
0000000000769a2c	fcmp	d11, #0.0
0000000000769a30	b.eq	0x769a50
0000000000769a34	movi	d0, #0000000000000000
0000000000769a38	fcmp	d11, d8
0000000000769a3c	b.eq	0x769a50
0000000000769a40	mov	x0, sp
0000000000769a44	mov	x1, #0x0
0000000000769a48	bl	__ZNK5Avoid3Box6lengthEm
0000000000769a4c	fsub	d0, d0, d11
0000000000769a50	str	d0, [x21, #0x20]
0000000000769a54	mov	w8, #0x3
0000000000769a58	b	0x769aa8
0000000000769a5c	mov	x8, #0x0
0000000000769a60	b	0x769a8c
0000000000769a64	fneg	d1, d2
0000000000769a68	fneg	d0, d0
0000000000769a6c	mov	w8, #0x2
0000000000769a70	b	0x769a9c
0000000000769a74	fneg	d1, d0
0000000000769a78	fmov	d0, d2
0000000000769a7c	mov	w8, #0x1
0000000000769a80	b	0x769a9c
0000000000769a84	mov	x8, #0x0
0000000000769a88	fneg	d0, d0
0000000000769a8c	fmov	d1, d2
0000000000769a90	b	0x769a9c
0000000000769a94	mov	x8, #0x0
0000000000769a98	fneg	d1, d2
0000000000769a9c	fadd	d0, d0, d10
0000000000769aa0	fadd	d1, d1, d10
0000000000769aa4	stp	d0, d1, [x21, #0x20]
0000000000769aa8	ldr	w10, [x21, #0x38]
0000000000769aac	and	w9, w10, #0xf
0000000000769ab0	cmp	w10, #0xf
0000000000769ab4	ccmp	w9, #0x0, #0x4, ne
0000000000769ab8	b.eq	0x769b90
0000000000769abc	mov	w9, #0x0
0000000000769ac0	str	wzr, [sp]
0000000000769ac4	tbz	w10, #0x0, 0x769ad0
0000000000769ac8	mov	w9, #0x1
0000000000769acc	strb	w9, [sp]
0000000000769ad0	tbnz	w10, #0x3, 0x769af4
0000000000769ad4	mov	w11, #0x0
0000000000769ad8	tbz	w10, #0x1, 0x769b00
0000000000769adc	mov	w12, #0x1
0000000000769ae0	strb	w12, [sp, #0x2]
0000000000769ae4	tbz	w10, #0x2, 0x769b08
0000000000769ae8	mov	w10, #0x1
0000000000769aec	strb	w10, [sp, #0x3]
0000000000769af0	b	0x769b0c
0000000000769af4	mov	w11, #0x1
0000000000769af8	strb	w11, [sp, #0x1]
0000000000769afc	tbnz	w10, #0x1, 0x769adc
0000000000769b00	mov	w12, #0x0
0000000000769b04	tbnz	w10, #0x2, 0x769ae8
0000000000769b08	mov	w10, #0x0
0000000000769b0c	cmp	w19, #0x3
0000000000769b10	b.eq	0x769b28
0000000000769b14	cmp	w19, #0x4
0000000000769b18	b.ne	0x769b30
0000000000769b1c	strb	w12, [sp]
0000000000769b20	strb	w9, [sp, #0x2]
0000000000769b24	b	0x769b30
0000000000769b28	strb	w11, [sp, #0x3]
0000000000769b2c	strb	w10, [sp, #0x1]
0000000000769b30	orr	x9, x23, x8
0000000000769b34	ldrb	w9, [x9]
0000000000769b38	str	w9, [x21, #0x38]
0000000000769b3c	add	w10, w8, #0x1
0000000000769b40	mov	x11, sp
0000000000769b44	bfxil	x11, x10, #0, #2
0000000000769b48	ldrb	w10, [x11]
0000000000769b4c	cbz	w10, 0x769b58
0000000000769b50	orr	w9, w9, #0x8
0000000000769b54	str	w9, [x21, #0x38]
0000000000769b58	add	w10, w8, #0x2
0000000000769b5c	mov	x11, sp
0000000000769b60	bfxil	x11, x10, #0, #2
0000000000769b64	ldrb	w10, [x11]
0000000000769b68	cbz	w10, 0x769b74
0000000000769b6c	orr	w9, w9, #0x2
0000000000769b70	str	w9, [x21, #0x38]
0000000000769b74	sub	w8, w8, #0x1
0000000000769b78	mov	x10, sp
0000000000769b7c	bfxil	x10, x8, #0, #2
0000000000769b80	ldrb	w8, [x10]
0000000000769b84	cbz	w8, 0x769b90
0000000000769b88	orr	w8, w9, #0x4
0000000000769b8c	str	w8, [x21, #0x38]
0000000000769b90	mov	x0, x21
0000000000769b94	bl	__ZN5Avoid18ShapeConnectionPin27updatePositionAndVisibilityEv
0000000000769b98	ldr	x0, [x20, #0x8]
0000000000769b9c	mov	x1, x21
0000000000769ba0	bl	__ZN5Avoid6Router19modifyConnectionPinEPNS_18ShapeConnectionPinE
0000000000769ba4	ldr	x9, [x25, #0x8]
0000000000769ba8	cbz	x9, 0x769bbc
0000000000769bac	mov	x8, x9
0000000000769bb0	ldr	x9, [x9]
0000000000769bb4	cbnz	x9, 0x769bac
0000000000769bb8	b	0x769bd0
0000000000769bbc	ldr	x8, [x25, #0x10]
0000000000769bc0	ldr	x9, [x8]
0000000000769bc4	cmp	x9, x25
0000000000769bc8	mov	x25, x8
0000000000769bcc	b.ne	0x769bbc
0000000000769bd0	mov	x25, x8
0000000000769bd4	cmp	x8, x22
0000000000769bd8	b.ne	0x7699b4
0000000000769bdc	b	0x769cf8
0000000000769be0	mov	x8, #0x0
0000000000769be4	b	0x769aa8
0000000000769be8	ldr	d12, [x21, #0x28]
0000000000769bec	fmov	d11, #-1.00000000
0000000000769bf0	fcmp	d12, #0.0
0000000000769bf4	fmov	d0, #-1.00000000
0000000000769bf8	b.eq	0x769c18
0000000000769bfc	movi	d0, #0000000000000000
0000000000769c00	fcmp	d12, d8
0000000000769c04	b.eq	0x769c18
0000000000769c08	mov	x0, sp
0000000000769c0c	mov	w1, #0x1
0000000000769c10	bl	__ZNK5Avoid3Box6lengthEm
0000000000769c14	fsub	d0, d0, d12
0000000000769c18	str	d0, [x21, #0x28]
0000000000769c1c	ldr	d12, [x21, #0x20]
0000000000769c20	fcmp	d12, #0.0
0000000000769c24	b.eq	0x769c44
0000000000769c28	movi	d11, #0000000000000000
0000000000769c2c	fcmp	d12, d8
0000000000769c30	b.eq	0x769c44
0000000000769c34	mov	x0, sp
0000000000769c38	mov	x1, #0x0
0000000000769c3c	bl	__ZNK5Avoid3Box6lengthEm
0000000000769c40	fsub	d11, d0, d12
0000000000769c44	str	d11, [x21, #0x20]
0000000000769c48	mov	w8, #0x2
0000000000769c4c	b	0x769aa8
0000000000769c50	ldp	d12, d11, [x21, #0x20]
0000000000769c54	fmov	d0, #-1.00000000
0000000000769c58	fcmp	d12, #0.0
0000000000769c5c	b.eq	0x769c7c
0000000000769c60	movi	d0, #0000000000000000
0000000000769c64	fcmp	d12, d8
0000000000769c68	b.eq	0x769c7c
0000000000769c6c	mov	x0, sp
0000000000769c70	mov	w1, #0x1
0000000000769c74	bl	__ZNK5Avoid3Box6lengthEm
0000000000769c78	fsub	d0, d0, d12
0000000000769c7c	stp	d11, d0, [x21, #0x20]
0000000000769c80	mov	w8, #0x1
0000000000769c84	b	0x769aa8
0000000000769c88	ldr	d11, [x21, #0x20]
0000000000769c8c	fmov	d0, #-1.00000000
0000000000769c90	fcmp	d11, #0.0
0000000000769c94	b.eq	0x769cb4
0000000000769c98	movi	d0, #0000000000000000
0000000000769c9c	fcmp	d11, d8
0000000000769ca0	b.eq	0x769cb4
0000000000769ca4	mov	x0, sp
0000000000769ca8	mov	x1, #0x0
0000000000769cac	bl	__ZNK5Avoid3Box6lengthEm
0000000000769cb0	fsub	d0, d0, d11
0000000000769cb4	mov	x8, #0x0
0000000000769cb8	str	d0, [x21, #0x20]
0000000000769cbc	b	0x769aa8
0000000000769cc0	ldr	d11, [x21, #0x28]
0000000000769cc4	fmov	d0, #-1.00000000
0000000000769cc8	fcmp	d11, #0.0
0000000000769ccc	b.eq	0x769cec
0000000000769cd0	movi	d0, #0000000000000000
0000000000769cd4	fcmp	d11, d8
0000000000769cd8	b.eq	0x769cec
0000000000769cdc	mov	x0, sp
0000000000769ce0	mov	w1, #0x1
0000000000769ce4	bl	__ZNK5Avoid3Box6lengthEm
0000000000769ce8	fsub	d0, d0, d11
0000000000769cec	mov	x8, #0x0
0000000000769cf0	str	d0, [x21, #0x28]
0000000000769cf4	b	0x769aa8
0000000000769cf8	ldp	x29, x30, [sp, #0xb0]
0000000000769cfc	ldp	x20, x19, [sp, #0xa0]
0000000000769d00	ldp	x22, x21, [sp, #0x90]
0000000000769d04	ldp	x24, x23, [sp, #0x80]
0000000000769d08	ldp	x26, x25, [sp, #0x70]
0000000000769d0c	ldp	x28, x27, [sp, #0x60]
0000000000769d10	ldp	d9, d8, [sp, #0x50]
0000000000769d14	ldp	d11, d10, [sp, #0x40]
0000000000769d18	ldp	d13, d12, [sp, #0x30]
0000000000769d1c	add	sp, sp, #0xc0
0000000000769d20	ret
```

### `Avoid::operator<<(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, Avoid::Constraint const&)`

- **符号原名**：`__ZN5AvoidlsERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERKNS_10ConstraintE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：244 行

```asm
0000000000783748	stp	d9, d8, [sp, #-0x70]!
000000000078374c	stp	x28, x27, [sp, #0x10]
0000000000783750	stp	x26, x25, [sp, #0x20]
0000000000783754	stp	x24, x23, [sp, #0x30]
0000000000783758	stp	x22, x21, [sp, #0x40]
000000000078375c	stp	x20, x19, [sp, #0x50]
0000000000783760	stp	x29, x30, [sp, #0x60]
0000000000783764	add	x29, sp, #0x60
0000000000783768	sub	sp, sp, #0x240
000000000078376c	mov	x21, x1
0000000000783770	mov	x19, x0
0000000000783774	ldrb	w23, [x1, #0x29]
0000000000783778	adrp	x8, 407 ; 0x91a000
000000000078377c	add	x8, x8, #0x5f3 ; literal pool for: "="
0000000000783780	adrp	x9, 416 ; 0x923000
0000000000783784	add	x9, x9, #0xae0 ; literal pool for: "<="
0000000000783788	cmp	w23, #0x0
000000000078378c	csel	x22, x9, x8, eq
0000000000783790	add	x0, sp, #0x138
0000000000783794	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000783798	add	x0, sp, #0x30
000000000078379c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000007837a0	ldr	x8, [x21]
00000000007837a4	ldr	d0, [x8, #0x20]
00000000007837a8	fmov	d8, #1.00000000
00000000007837ac	fcmp	d0, d8
00000000007837b0	b.eq	0x7837cc
00000000007837b4	add	x0, sp, #0x138
00000000007837b8	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000007837bc	adrp	x1, 406 ; 0x919000
00000000007837c0	add	x1, x1, #0x582 ; literal pool for: "*"
00000000007837c4	mov	w2, #0x1
00000000007837c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000007837cc	ldr	x8, [x21, #0x8]
00000000007837d0	ldr	d0, [x8, #0x20]
00000000007837d4	fcmp	d0, d8
00000000007837d8	b.eq	0x7837f4
00000000007837dc	add	x0, sp, #0x30
00000000007837e0	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000007837e4	adrp	x1, 406 ; 0x919000
00000000007837e8	add	x1, x1, #0x582 ; literal pool for: "*"
00000000007837ec	mov	w2, #0x1
00000000007837f0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000007837f4	add	x8, sp, #0x138
00000000007837f8	add	x20, x8, #0x8
00000000007837fc	add	x24, sp, #0x18
0000000000783800	add	x8, sp, #0x18
0000000000783804	mov	x0, x20
0000000000783808	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000078380c	ldrb	w8, [sp, #0x2f]
0000000000783810	sxtb	w9, w8
0000000000783814	ldp	x10, x11, [sp, #0x18]
0000000000783818	cmp	w9, #0x0
000000000078381c	csel	x1, x10, x24, lt
0000000000783820	csel	x2, x11, x8, lt
0000000000783824	mov	x0, x19
0000000000783828	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000078382c	ldr	x1, [x21]
0000000000783830	bl	__ZN5AvoidlsERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERKNS_8VariableE
0000000000783834	adrp	x1, 402 ; 0x915000
0000000000783838	add	x1, x1, #0x5da ; literal pool for: "+"
000000000078383c	mov	w2, #0x1
0000000000783840	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000783844	ldr	d0, [x21, #0x10]
0000000000783848	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
000000000078384c	cmp	w23, #0x0
0000000000783850	mov	w8, #0x1
0000000000783854	cinc	x2, x8, eq
0000000000783858	mov	x1, x22
000000000078385c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000783860	mov	x23, x0
0000000000783864	add	x8, sp, #0x30
0000000000783868	add	x22, x8, #0x8
000000000078386c	mov	x24, sp
0000000000783870	mov	x8, sp
0000000000783874	mov	x0, x22
0000000000783878	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000078387c	ldrb	w8, [sp, #0x17]
0000000000783880	sxtb	w9, w8
0000000000783884	ldp	x10, x11, [sp]
0000000000783888	cmp	w9, #0x0
000000000078388c	csel	x1, x10, x24, lt
0000000000783890	csel	x2, x11, x8, lt
0000000000783894	mov	x0, x23
0000000000783898	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000078389c	ldr	x1, [x21, #0x8]
00000000007838a0	bl	__ZN5AvoidlsERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERKNS_8VariableE
00000000007838a4	ldrsb	w8, [sp, #0x17]
00000000007838a8	tbz	w8, #0x1f, 0x7838b4
00000000007838ac	ldr	x0, [sp]
00000000007838b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007838b4	ldrsb	w8, [sp, #0x2f]
00000000007838b8	tbz	w8, #0x1f, 0x7838c4
00000000007838bc	ldr	x0, [sp, #0x18]
00000000007838c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007838c4	ldr	x8, [x21]
00000000007838c8	ldr	x8, [x8, #0x30]
00000000007838cc	cbz	x8, 0x783904
00000000007838d0	ldr	x8, [x21, #0x8]
00000000007838d4	ldr	x8, [x8, #0x30]
00000000007838d8	cbz	x8, 0x783904
00000000007838dc	adrp	x1, 407 ; 0x91a000
00000000007838e0	add	x1, x1, #0x5df ; literal pool for: "("
00000000007838e4	mov	x0, x19
00000000007838e8	mov	w2, #0x1
00000000007838ec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000007838f0	ldrb	w8, [x21, #0x2a]
00000000007838f4	cbz	w8, 0x783918
00000000007838f8	mov	x8, #0x7fefffffffffffff
00000000007838fc	fmov	d0, x8
0000000000783900	b	0x783990
0000000000783904	adrp	x1, 462 ; 0x951000
0000000000783908	add	x1, x1, #0x6e6 ; literal pool for: "(vars have no position)"
000000000078390c	mov	w2, #0x17
0000000000783910	mov	x0, x19
0000000000783914	b	0x7839f0
0000000000783918	ldrb	w9, [x21, #0x2b]
000000000078391c	ldr	x8, [x21, #0x8]
0000000000783920	cbz	w9, 0x783960
0000000000783924	ldr	x9, [x8, #0x30]
0000000000783928	ldp	d1, d0, [x9, #0x8]
000000000078392c	ldp	d2, d3, [x8, #0x20]
0000000000783930	fmadd	d0, d0, d1, d3
0000000000783934	fdiv	d0, d0, d2
0000000000783938	ldr	d1, [x21, #0x10]
000000000078393c	fnmsub	d0, d2, d0, d1
0000000000783940	ldr	x8, [x21]
0000000000783944	ldr	x9, [x8, #0x30]
0000000000783948	ldp	d2, d1, [x9, #0x8]
000000000078394c	ldp	d3, d4, [x8, #0x20]
0000000000783950	fmadd	d1, d1, d2, d4
0000000000783954	fdiv	d1, d1, d3
0000000000783958	fmsub	d0, d3, d1, d0
000000000078395c	b	0x783990
0000000000783960	ldr	x9, [x8, #0x30]
0000000000783964	ldr	d0, [x9, #0x8]
0000000000783968	ldr	d1, [x8, #0x28]
000000000078396c	fadd	d0, d0, d1
0000000000783970	ldr	d1, [x21, #0x10]
0000000000783974	fsub	d0, d0, d1
0000000000783978	ldr	x8, [x21]
000000000078397c	ldr	x9, [x8, #0x30]
0000000000783980	ldr	d1, [x9, #0x8]
0000000000783984	ldr	d2, [x8, #0x28]
0000000000783988	fadd	d1, d1, d2
000000000078398c	fsub	d0, d0, d1
0000000000783990	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000783994	adrp	x1, 403 ; 0x916000
0000000000783998	add	x1, x1, #0x395 ; literal pool for: ")"
000000000078399c	mov	w2, #0x1
00000000007839a0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000007839a4	ldrb	w8, [x21, #0x28]
00000000007839a8	adrp	x9, 462 ; 0x951000
00000000007839ac	add	x9, x9, #0x6d9 ; literal pool for: "-active"
00000000007839b0	adrp	x10, 402 ; 0x915000
00000000007839b4	add	x10, x10, #0x2f9 ; literal pool for: ""
00000000007839b8	cmp	w8, #0x0
00000000007839bc	csel	x1, x10, x9, eq
00000000007839c0	mov	w8, #0x7
00000000007839c4	csel	x2, xzr, x8, eq
00000000007839c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000007839cc	adrp	x1, 462 ; 0x951000
00000000007839d0	add	x1, x1, #0x6e1 ; literal pool for: "(lm="
00000000007839d4	mov	w2, #0x4
00000000007839d8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000007839dc	ldr	d0, [x21, #0x18]
00000000007839e0	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000007839e4	adrp	x1, 403 ; 0x916000
00000000007839e8	add	x1, x1, #0x395 ; literal pool for: ")"
00000000007839ec	mov	w2, #0x1
00000000007839f0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000007839f4	adrp	x8, 597 ; 0x9d8000
00000000007839f8	add	x8, x8, #0x678
00000000007839fc	add	x24, x8, #0x18
0000000000783a00	add	x9, sp, #0x30
0000000000783a04	add	x23, x9, #0x70
0000000000783a08	add	x25, x8, #0x40
0000000000783a0c	str	x25, [sp, #0xa0]
0000000000783a10	adrp	x8, 597 ; 0x9d8000
0000000000783a14	add	x8, x8, #0x750
0000000000783a18	add	x26, x8, #0x10
0000000000783a1c	stp	x24, x26, [sp, #0x30]
0000000000783a20	ldrsb	w8, [sp, #0x8f]
0000000000783a24	tbz	w8, #0x1f, 0x783a30
0000000000783a28	ldr	x0, [sp, #0x78]
0000000000783a2c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000783a30	mov	x0, x22
0000000000783a34	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000783a38	adrp	x8, 597 ; 0x9d8000
0000000000783a3c	add	x8, x8, #0x6c8
0000000000783a40	add	x21, x8, #0x8
0000000000783a44	add	x0, sp, #0x30
0000000000783a48	mov	x1, x21
0000000000783a4c	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000783a50	mov	x0, x23
0000000000783a54	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000783a58	add	x8, sp, #0x138
0000000000783a5c	add	x22, x8, #0x70
0000000000783a60	str	x25, [sp, #0x1a8]
0000000000783a64	stp	x24, x26, [sp, #0x138]
0000000000783a68	ldrsb	w8, [sp, #0x197]
0000000000783a6c	tbz	w8, #0x1f, 0x783a78
0000000000783a70	ldr	x0, [sp, #0x180]
0000000000783a74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000783a78	mov	x0, x20
0000000000783a7c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000783a80	add	x0, sp, #0x138
0000000000783a84	mov	x1, x21
0000000000783a88	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000783a8c	mov	x0, x22
0000000000783a90	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000783a94	mov	x0, x19
0000000000783a98	add	sp, sp, #0x240
0000000000783a9c	ldp	x29, x30, [sp, #0x60]
0000000000783aa0	ldp	x20, x19, [sp, #0x50]
0000000000783aa4	ldp	x22, x21, [sp, #0x40]
0000000000783aa8	ldp	x24, x23, [sp, #0x30]
0000000000783aac	ldp	x26, x25, [sp, #0x20]
0000000000783ab0	ldp	x28, x27, [sp, #0x10]
0000000000783ab4	ldp	d9, d8, [sp], #0x70
0000000000783ab8	ret
0000000000783abc	b	0x783ae4
0000000000783ac0	b	0x783afc
0000000000783ac4	mov	x19, x0
0000000000783ac8	b	0x783b08
0000000000783acc	mov	x19, x0
0000000000783ad0	ldrsb	w8, [sp, #0x17]
0000000000783ad4	tbz	w8, #0x1f, 0x783ae8
0000000000783ad8	ldr	x0, [sp]
0000000000783adc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000783ae0	b	0x783ae8
0000000000783ae4	mov	x19, x0
0000000000783ae8	ldrsb	w8, [sp, #0x2f]
0000000000783aec	tbz	w8, #0x1f, 0x783b00
0000000000783af0	ldr	x0, [sp, #0x18]
0000000000783af4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000783af8	b	0x783b00
0000000000783afc	mov	x19, x0
0000000000783b00	add	x0, sp, #0x30
0000000000783b04	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000783b08	add	x0, sp, #0x138
0000000000783b0c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000783b10	mov	x0, x19
0000000000783b14	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Avoid::ImproveOrthogonalRoutes::buildOrthogonalNudgingOrderInfo()`

- **符号原名**：`__ZN5Avoid23ImproveOrthogonalRoutes31buildOrthogonalNudgingOrderInfoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：243 行

```asm
0000000000774608	sub	sp, sp, #0x120
000000000077460c	stp	x28, x27, [sp, #0xc0]
0000000000774610	stp	x26, x25, [sp, #0xd0]
0000000000774614	stp	x24, x23, [sp, #0xe0]
0000000000774618	stp	x22, x21, [sp, #0xf0]
000000000077461c	stp	x20, x19, [sp, #0x100]
0000000000774620	stp	x29, x30, [sp, #0x110]
0000000000774624	add	x29, sp, #0x110
0000000000774628	mov	x19, x0
000000000077462c	bl	__ZN5Avoid23ImproveOrthogonalRoutes24simplifyOrthogonalRoutesEv
0000000000774630	ldr	x0, [x19]
0000000000774634	mov	w1, #0x6
0000000000774638	bl	__ZNK5Avoid6Router13routingOptionENS_13RoutingOptionE
000000000077463c	tbz	w0, #0x0, 0x774648
0000000000774640	mov	w8, #0x1
0000000000774644	b	0x774654
0000000000774648	ldr	x8, [x19, #0x30]
000000000077464c	cmp	x8, #0x0
0000000000774650	cset	w8, ne
0000000000774654	str	w8, [sp, #0x1c]
0000000000774658	ldr	x8, [x19]
000000000077465c	add	x2, x8, #0x20
0000000000774660	ldr	x1, [x8, #0x28]
0000000000774664	stp	xzr, xzr, [x29, #-0x68]
0000000000774668	stur	xzr, [x29, #-0x70]
000000000077466c	cmp	x1, x2
0000000000774670	b.eq	0x774690
0000000000774674	mov	x3, #0x0
0000000000774678	mov	x8, x1
000000000077467c	add	x3, x3, #0x1
0000000000774680	ldr	x8, [x8, #0x8]
0000000000774684	cmp	x8, x2
0000000000774688	b.ne	0x77467c
000000000077468c	b	0x774694
0000000000774690	mov	x3, #0x0
0000000000774694	sub	x0, x29, #0x70
0000000000774698	bl	__ZNSt3__16vectorIPN5Avoid7ConnRefENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006INS_15__list_iteratorIS3_PvEESA_EEvT_T0_m
000000000077469c	ldp	x9, x8, [x29, #-0x70]
00000000007746a0	sub	x8, x8, x9
00000000007746a4	asr	x1, x8, #3
00000000007746a8	add	x0, sp, #0x88
00000000007746ac	bl	__ZNSt3__16vectorIN5Avoid7PolygonENS_9allocatorIS2_EEEC2Em
00000000007746b0	ldp	x8, x9, [x29, #-0x70]
00000000007746b4	cmp	x9, x8
00000000007746b8	b.eq	0x77493c
00000000007746bc	mov	x21, #0x0
00000000007746c0	mov	x22, #0x0
00000000007746c4	mov	x23, #-0x5555555555555556
00000000007746c8	movk	x23, #0xaaab
00000000007746cc	ldr	x0, [x8, x22, lsl #3]
00000000007746d0	bl	__ZN5Avoid7ConnRef12displayRouteEv
00000000007746d4	mov	x20, x0
00000000007746d8	ldr	x24, [sp, #0x88]
00000000007746dc	ldr	w9, [x0, #0x8]
00000000007746e0	add	x8, x24, x21
00000000007746e4	cmp	x8, x0
00000000007746e8	str	w9, [x8, #0x8]
00000000007746ec	b.eq	0x774730
00000000007746f0	add	x0, x8, #0x10
00000000007746f4	ldp	x1, x2, [x20, #0x10]
00000000007746f8	sub	x8, x2, x1
00000000007746fc	asr	x8, x8, #3
0000000000774700	mul	x3, x8, x23
0000000000774704	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
0000000000774708	add	x24, x24, x21
000000000077470c	add	x0, x24, #0x28
0000000000774710	ldp	x1, x2, [x20, #0x28]
0000000000774714	sub	x3, x2, x1
0000000000774718	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE18__assign_with_sizeB8ue170006IPcS5_EEvT_T0_l
000000000077471c	add	x0, x24, #0x40
0000000000774720	ldp	x1, x2, [x20, #0x40]
0000000000774724	sub	x8, x2, x1
0000000000774728	asr	x3, x8, #5
000000000077472c	bl	__ZNSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE18__assign_with_sizeB8ue170006IPS4_S9_EEvT_T0_l
0000000000774730	add	x22, x22, #0x1
0000000000774734	ldp	x8, x9, [x29, #-0x70]
0000000000774738	sub	x10, x9, x8
000000000077473c	add	x21, x21, #0x58
0000000000774740	cmp	x22, x10, asr #3
0000000000774744	b.lo	0x7746cc
0000000000774748	cmp	x9, x8
000000000077474c	b.eq	0x77493c
0000000000774750	mov	x20, #0x0
0000000000774754	mov	w21, #0x58
0000000000774758	ldr	x0, [x8, x20, lsl #3]
000000000077475c	bl	__ZNK5Avoid7ConnRef11routingTypeEv
0000000000774760	ldp	x10, x9, [x29, #-0x70]
0000000000774764	cmp	w0, #0x2
0000000000774768	b.ne	0x7747c8
000000000077476c	mov	x8, x9
0000000000774770	cmp	x9, x10
0000000000774774	b.eq	0x7747cc
0000000000774778	mov	x22, #0x0
000000000077477c	mov	x23, #0x0
0000000000774780	cmp	x20, x23
0000000000774784	b.eq	0x7747b0
0000000000774788	ldr	x0, [x10, x23, lsl #3]
000000000077478c	bl	__ZNK5Avoid7ConnRef11routingTypeEv
0000000000774790	cmp	w0, #0x2
0000000000774794	b.ne	0x7747b0
0000000000774798	ldr	x8, [sp, #0x88]
000000000077479c	madd	x2, x20, x21, x8
00000000007747a0	add	x0, x8, x22
00000000007747a4	movi	d0, #0000000000000000
00000000007747a8	mov	w1, #0x1
00000000007747ac	bl	__ZN5Avoid22splitBranchingSegmentsERNS_7PolygonEbS1_d
00000000007747b0	add	x23, x23, #0x1
00000000007747b4	ldp	x10, x9, [x29, #-0x70]
00000000007747b8	sub	x8, x9, x10
00000000007747bc	add	x22, x22, #0x58
00000000007747c0	cmp	x23, x8, asr #3
00000000007747c4	b.lo	0x774780
00000000007747c8	mov	x8, x10
00000000007747cc	add	x20, x20, #0x1
00000000007747d0	sub	x10, x9, x8
00000000007747d4	cmp	x20, x10, asr #3
00000000007747d8	b.lo	0x774758
00000000007747dc	cmp	x9, x8
00000000007747e0	b.eq	0x77493c
00000000007747e4	mov	x27, #0x0
00000000007747e8	add	x10, x19, #0x8
00000000007747ec	add	x9, x19, #0x20
00000000007747f0	stp	x9, x10, [sp, #0x8]
00000000007747f4	mov	w26, #0x58
00000000007747f8	ldr	x20, [x8, x27, lsl #3]
00000000007747fc	mov	x0, x20
0000000000774800	bl	__ZNK5Avoid7ConnRef11routingTypeEv
0000000000774804	cmp	w0, #0x2
0000000000774808	b.ne	0x774920
000000000077480c	add	x24, x27, #0x1
0000000000774810	ldp	x8, x9, [x29, #-0x70]
0000000000774814	sub	x9, x9, x8
0000000000774818	cmp	x24, x9, asr #3
000000000077481c	b.hs	0x77492c
0000000000774820	mov	x28, x24
0000000000774824	ldr	x21, [x8, x28, lsl #3]
0000000000774828	mov	x0, x21
000000000077482c	bl	__ZNK5Avoid7ConnRef11routingTypeEv
0000000000774830	cmp	w0, #0x2
0000000000774834	b.ne	0x774908
0000000000774838	ldr	x8, [sp, #0x88]
000000000077483c	madd	x22, x27, x26, x8
0000000000774840	madd	x1, x28, x26, x8
0000000000774844	add	x0, sp, #0x28
0000000000774848	mov	w2, #0x1
000000000077484c	mov	x3, x22
0000000000774850	mov	x4, x21
0000000000774854	mov	x5, x20
0000000000774858	bl	__ZN5Avoid18ConnectorCrossingsC1ERNS_7PolygonEbS2_PNS_7ConnRefES4_
000000000077485c	mov	w19, #0x0
0000000000774860	ldr	x8, [sp, #0x10]
0000000000774864	str	x8, [sp, #0x68]
0000000000774868	mov	w25, #0x1
000000000077486c	ldr	x8, [x22]
0000000000774870	ldr	x8, [x8, #0x20]
0000000000774874	mov	x0, x22
0000000000774878	blr	x8
000000000077487c	cmp	x25, x0
0000000000774880	b.hs	0x7748bc
0000000000774884	ldr	x8, [x22]
0000000000774888	ldr	x8, [x8, #0x20]
000000000077488c	mov	x0, x22
0000000000774890	blr	x8
0000000000774894	add	x23, x25, #0x1
0000000000774898	cmp	x23, x0
000000000077489c	cset	w2, eq
00000000007748a0	add	x0, sp, #0x28
00000000007748a4	mov	x1, x25
00000000007748a8	bl	__ZN5Avoid18ConnectorCrossings15countForSegmentEmb
00000000007748ac	ldr	w8, [sp, #0x5c]
00000000007748b0	orr	w19, w8, w19
00000000007748b4	mov	x25, x23
00000000007748b8	b	0x77486c
00000000007748bc	tst	w19, #0x4
00000000007748c0	cset	w8, eq
00000000007748c4	ldr	w9, [sp, #0x1c]
00000000007748c8	orr	w8, w9, w8
00000000007748cc	tbnz	w8, #0x0, 0x774908
00000000007748d0	mov	x0, x20
00000000007748d4	bl	__ZNK5Avoid7ConnRef2idEv
00000000007748d8	mov	x22, x0
00000000007748dc	mov	x0, x21
00000000007748e0	bl	__ZNK5Avoid7ConnRef2idEv
00000000007748e4	cmp	w22, w0
00000000007748e8	csel	w8, w22, w0, lo
00000000007748ec	strh	w8, [sp, #0x20]
00000000007748f0	csel	w8, w22, w0, hi
00000000007748f4	strh	w8, [sp, #0x22]
00000000007748f8	add	x1, sp, #0x20
00000000007748fc	add	x2, sp, #0x20
0000000000774900	ldr	x0, [sp, #0x8]
0000000000774904	bl	__ZNSt3__16__treeIN5Avoid12UnsignedPairENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000774908	add	x28, x28, #0x1
000000000077490c	ldp	x8, x9, [x29, #-0x70]
0000000000774910	sub	x9, x9, x8
0000000000774914	cmp	x28, x9, asr #3
0000000000774918	b.lo	0x774824
000000000077491c	b	0x77492c
0000000000774920	ldp	x8, x9, [x29, #-0x70]
0000000000774924	add	x24, x27, #0x1
0000000000774928	sub	x9, x9, x8
000000000077492c	asr	x9, x9, #3
0000000000774930	mov	x27, x24
0000000000774934	cmp	x24, x9
0000000000774938	b.lo	0x7747f8
000000000077493c	add	x8, sp, #0x88
0000000000774940	str	x8, [sp, #0x28]
0000000000774944	add	x0, sp, #0x28
0000000000774948	bl	__ZNSt3__16vectorIN5Avoid7PolygonENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000077494c	ldur	x0, [x29, #-0x70]
0000000000774950	cbz	x0, 0x77495c
0000000000774954	stur	x0, [x29, #-0x68]
0000000000774958	bl	0x889280 ; symbol stub for: __ZdlPv
000000000077495c	ldp	x29, x30, [sp, #0x110]
0000000000774960	ldp	x20, x19, [sp, #0x100]
0000000000774964	ldp	x22, x21, [sp, #0xf0]
0000000000774968	ldp	x24, x23, [sp, #0xe0]
000000000077496c	ldp	x26, x25, [sp, #0xd0]
0000000000774970	ldp	x28, x27, [sp, #0xc0]
0000000000774974	add	sp, sp, #0x120
0000000000774978	ret
000000000077497c	mov	x19, x0
0000000000774980	b	0x7749bc
0000000000774984	b	0x7749a8
0000000000774988	b	0x7749a8
000000000077498c	b	0x7749a8
0000000000774990	b	0x7749a8
0000000000774994	b	0x7749a8
0000000000774998	b	0x7749a8
000000000077499c	b	0x7749a8
00000000007749a0	b	0x7749a8
00000000007749a4	b	0x7749a8
00000000007749a8	mov	x19, x0
00000000007749ac	add	x8, sp, #0x88
00000000007749b0	str	x8, [sp, #0x28]
00000000007749b4	add	x0, sp, #0x28
00000000007749b8	bl	__ZNSt3__16vectorIN5Avoid7PolygonENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000007749bc	ldur	x0, [x29, #-0x70]
00000000007749c0	cbz	x0, 0x7749cc
00000000007749c4	stur	x0, [x29, #-0x68]
00000000007749c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007749cc	mov	x0, x19
00000000007749d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Avoid::ConnRef::outputCode(__sFILE*) const`

- **符号原名**：`__ZNK5Avoid7ConnRef10outputCodeEP7__sFILE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：243 行

```asm
000000000079c2c4	sub	sp, sp, #0xe0
000000000079c2c8	stp	x26, x25, [sp, #0x90]
000000000079c2cc	stp	x24, x23, [sp, #0xa0]
000000000079c2d0	stp	x22, x21, [sp, #0xb0]
000000000079c2d4	stp	x20, x19, [sp, #0xc0]
000000000079c2d8	stp	x29, x30, [sp, #0xd0]
000000000079c2dc	add	x29, sp, #0xd0
000000000079c2e0	mov	x19, x1
000000000079c2e4	mov	x20, x0
000000000079c2e8	ldr	w8, [x0, #0x8]
000000000079c2ec	str	x8, [sp]
000000000079c2f0	adrp	x1, 438 ; 0x952000
000000000079c2f4	add	x1, x1, #0xad1 ; literal pool for: "    // connRef%u\n"
000000000079c2f8	mov	x0, x19
000000000079c2fc	bl	0x889544 ; symbol stub for: _fprintf
000000000079c300	ldr	w8, [x20, #0x8]
000000000079c304	str	x8, [sp]
000000000079c308	adrp	x1, 438 ; 0x952000
000000000079c30c	add	x1, x1, #0xae3 ; literal pool for: "    connRef = new ConnRef(router, %u);\n"
000000000079c310	mov	x0, x19
000000000079c314	bl	0x889544 ; symbol stub for: _fprintf
000000000079c318	ldr	x0, [x20, #0x108]
000000000079c31c	cbz	x0, 0x79c334
000000000079c320	adrp	x2, 438 ; 0x952000
000000000079c324	add	x2, x2, #0xb0b ; literal pool for: "src"
000000000079c328	mov	x1, x19
000000000079c32c	bl	__ZNK5Avoid7ConnEnd10outputCodeEP7__sFILEPKc
000000000079c330	b	0x79c35c
000000000079c334	ldr	x8, [x20, #0xe0]
000000000079c338	cbz	x8, 0x79c374
000000000079c33c	ldp	d0, d1, [x8, #0x10]
000000000079c340	ldr	w8, [x8, #0xc8]
000000000079c344	str	x8, [sp, #0x10]
000000000079c348	stp	d0, d1, [sp]
000000000079c34c	adrp	x1, 438 ; 0x952000
000000000079c350	add	x1, x1, #0xb37 ; literal pool for: "    srcPt = ConnEnd(Point(%g, %g), %u);\n"
000000000079c354	mov	x0, x19
000000000079c358	bl	0x889544 ; symbol stub for: _fprintf
000000000079c35c	adrp	x0, 438 ; 0x952000
000000000079c360	add	x0, x0, #0xb0f ; literal pool for: "    connRef->setSourceEndpoint(srcPt);\n"
000000000079c364	mov	w1, #0x27
000000000079c368	mov	w2, #0x1
000000000079c36c	mov	x3, x19
000000000079c370	bl	0x8895b0 ; symbol stub for: _fwrite
000000000079c374	ldr	x0, [x20, #0x110]
000000000079c378	cbz	x0, 0x79c390
000000000079c37c	adrp	x2, 438 ; 0x952000
000000000079c380	add	x2, x2, #0xb60 ; literal pool for: "dst"
000000000079c384	mov	x1, x19
000000000079c388	bl	__ZNK5Avoid7ConnEnd10outputCodeEP7__sFILEPKc
000000000079c38c	b	0x79c3b8
000000000079c390	ldr	x8, [x20, #0xe8]
000000000079c394	cbz	x8, 0x79c3d0
000000000079c398	ldp	d0, d1, [x8, #0x10]
000000000079c39c	ldr	w8, [x8, #0xc8]
000000000079c3a0	str	x8, [sp, #0x10]
000000000079c3a4	stp	d0, d1, [sp]
000000000079c3a8	adrp	x1, 438 ; 0x952000
000000000079c3ac	add	x1, x1, #0xb8a ; literal pool for: "    dstPt = ConnEnd(Point(%g, %g), %u);\n"
000000000079c3b0	mov	x0, x19
000000000079c3b4	bl	0x889544 ; symbol stub for: _fprintf
000000000079c3b8	adrp	x0, 438 ; 0x952000
000000000079c3bc	add	x0, x0, #0xb64 ; literal pool for: "    connRef->setDestEndpoint(dstPt);\n"
000000000079c3c0	mov	w1, #0x25
000000000079c3c4	mov	w2, #0x1
000000000079c3c8	mov	x3, x19
000000000079c3cc	bl	0x8895b0 ; symbol stub for: _fwrite
000000000079c3d0	ldr	w8, [x20, #0xc]
000000000079c3d4	str	x8, [sp]
000000000079c3d8	adrp	x1, 438 ; 0x952000
000000000079c3dc	add	x1, x1, #0xbb3 ; literal pool for: "    connRef->setRoutingType((ConnType)%u);\n"
000000000079c3e0	mov	x0, x19
000000000079c3e4	bl	0x889544 ; symbol stub for: _fprintf
000000000079c3e8	ldrb	w8, [x20, #0x18]
000000000079c3ec	tbz	w8, #0x6, 0x79c580
000000000079c3f0	adrp	x24, 572 ; 0x9d8000
000000000079c3f4	add	x24, x24, #0x580
000000000079c3f8	add	x8, x24, #0x10
000000000079c3fc	str	x8, [sp, #0x38]
000000000079c400	ldr	w8, [x20, #0x28]
000000000079c404	str	w8, [sp, #0x40]
000000000079c408	add	x21, sp, #0x38
000000000079c40c	add	x0, x21, #0x10
000000000079c410	stp	xzr, xzr, [sp, #0x50]
000000000079c414	str	xzr, [sp, #0x48]
000000000079c418	ldp	x1, x2, [x20, #0x30]
000000000079c41c	sub	x8, x2, x1
000000000079c420	asr	x8, x8, #3
000000000079c424	mov	x9, #-0x5555555555555556
000000000079c428	movk	x9, #0xaaab
000000000079c42c	mul	x3, x8, x9
000000000079c430	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000079c434	add	x0, x21, #0x28
000000000079c438	stp	xzr, xzr, [sp, #0x60]
000000000079c43c	str	xzr, [sp, #0x70]
000000000079c440	ldp	x1, x2, [x20, #0x48]
000000000079c444	sub	x3, x2, x1
000000000079c448	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE16__init_with_sizeB8ue170006IPcS5_EEvT_T0_m
000000000079c44c	add	x0, x21, #0x40
000000000079c450	stp	xzr, xzr, [sp, #0x78]
000000000079c454	str	xzr, [sp, #0x88]
000000000079c458	ldp	x1, x2, [x20, #0x60]
000000000079c45c	sub	x8, x2, x1
000000000079c460	asr	x3, x8, #5
000000000079c464	bl	__ZNSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
000000000079c468	ldr	w8, [x20, #0x8]
000000000079c46c	str	x8, [sp]
000000000079c470	adrp	x1, 438 ; 0x952000
000000000079c474	add	x1, x1, #0xbdf ; literal pool for: "    newRoute._id = %u;\n"
000000000079c478	mov	x0, x19
000000000079c47c	bl	0x889544 ; symbol stub for: _fprintf
000000000079c480	add	x0, sp, #0x38
000000000079c484	bl	__ZNK5Avoid7Polygon4sizeEv
000000000079c488	str	x0, [sp]
000000000079c48c	adrp	x1, 438 ; 0x952000
000000000079c490	add	x1, x1, #0xbf7 ; literal pool for: "    newRoute.ps.resize(%d);\n"
000000000079c494	mov	x0, x19
000000000079c498	bl	0x889544 ; symbol stub for: _fprintf
000000000079c49c	mov	x25, #0x0
000000000079c4a0	mov	x26, #0x0
000000000079c4a4	adrp	x21, 438 ; 0x952000
000000000079c4a8	add	x21, x21, #0xc14 ; literal pool for: "    newRoute.ps[%d] = Point(%g, %g);\n"
000000000079c4ac	adrp	x22, 438 ; 0x952000
000000000079c4b0	add	x22, x22, #0xc3a ; literal pool for: "    newRoute.ps[%d].id = %u;\n"
000000000079c4b4	adrp	x23, 438 ; 0x952000
000000000079c4b8	add	x23, x23, #0xc58 ; literal pool for: "    newRoute.ps[%d].vn = %u;\n"
000000000079c4bc	add	x0, sp, #0x38
000000000079c4c0	bl	__ZNK5Avoid7Polygon4sizeEv
000000000079c4c4	cmp	x26, x0
000000000079c4c8	b.hs	0x79c530
000000000079c4cc	ldr	x8, [sp, #0x48]
000000000079c4d0	add	x8, x8, x25
000000000079c4d4	ldp	d0, d1, [x8]
000000000079c4d8	stp	d0, d1, [sp, #0x8]
000000000079c4dc	str	x26, [sp]
000000000079c4e0	mov	x0, x19
000000000079c4e4	mov	x1, x21
000000000079c4e8	bl	0x889544 ; symbol stub for: _fprintf
000000000079c4ec	ldr	x8, [sp, #0x48]
000000000079c4f0	add	x8, x8, x25
000000000079c4f4	ldr	w8, [x8, #0x10]
000000000079c4f8	stp	x26, x8, [sp]
000000000079c4fc	mov	x0, x19
000000000079c500	mov	x1, x22
000000000079c504	bl	0x889544 ; symbol stub for: _fprintf
000000000079c508	ldr	x8, [sp, #0x48]
000000000079c50c	add	x8, x8, x25
000000000079c510	ldrh	w8, [x8, #0x14]
000000000079c514	stp	x26, x8, [sp]
000000000079c518	mov	x0, x19
000000000079c51c	mov	x1, x23
000000000079c520	bl	0x889544 ; symbol stub for: _fprintf
000000000079c524	add	x26, x26, #0x1
000000000079c528	add	x25, x25, #0x18
000000000079c52c	b	0x79c4bc
000000000079c530	adrp	x0, 438 ; 0x952000
000000000079c534	add	x0, x0, #0xc76 ; literal pool for: "    connRef->setFixedRoute(newRoute);\n"
000000000079c538	mov	w1, #0x26
000000000079c53c	mov	w2, #0x1
000000000079c540	mov	x3, x19
000000000079c544	bl	0x8895b0 ; symbol stub for: _fwrite
000000000079c548	add	x8, x24, #0x10
000000000079c54c	str	x8, [sp, #0x38]
000000000079c550	ldr	x0, [sp, #0x78]
000000000079c554	cbz	x0, 0x79c560
000000000079c558	str	x0, [sp, #0x80]
000000000079c55c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079c560	ldr	x0, [sp, #0x60]
000000000079c564	cbz	x0, 0x79c570
000000000079c568	str	x0, [sp, #0x68]
000000000079c56c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079c570	ldr	x0, [sp, #0x48]
000000000079c574	cbz	x0, 0x79c580
000000000079c578	str	x0, [sp, #0x50]
000000000079c57c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079c580	ldp	x8, x9, [x20, #0x118]
000000000079c584	cmp	x8, x9
000000000079c588	b.eq	0x79c620
000000000079c58c	sub	x8, x9, x8
000000000079c590	lsr	x8, x8, #5
000000000079c594	ldr	w9, [x20, #0x8]
000000000079c598	stp	x9, x8, [sp]
000000000079c59c	adrp	x1, 438 ; 0x952000
000000000079c5a0	add	x1, x1, #0xc9d ; literal pool for: "    std::vector<Checkpoint> checkpoints%u(%d);\n"
000000000079c5a4	mov	x0, x19
000000000079c5a8	bl	0x889544 ; symbol stub for: _fprintf
000000000079c5ac	ldp	x8, x9, [x20, #0x118]
000000000079c5b0	cmp	x9, x8
000000000079c5b4	b.eq	0x79c608
000000000079c5b8	mov	x22, #0x0
000000000079c5bc	mov	x23, #0x0
000000000079c5c0	adrp	x21, 438 ; 0x952000
000000000079c5c4	add	x21, x21, #0xccd ; literal pool for: "    checkpoints%u[%d] = Checkpoint(Point(%g, %g), (ConnDirFlags) %d, (ConnDirFlags) %d);\n"
000000000079c5c8	add	x8, x8, x22
000000000079c5cc	ldp	d0, d1, [x8]
000000000079c5d0	ldp	w9, w8, [x8, #0x18]
000000000079c5d4	ldr	w10, [x20, #0x8]
000000000079c5d8	stp	x9, x8, [sp, #0x20]
000000000079c5dc	stp	d0, d1, [sp, #0x10]
000000000079c5e0	stp	x10, x23, [sp]
000000000079c5e4	mov	x0, x19
000000000079c5e8	mov	x1, x21
000000000079c5ec	bl	0x889544 ; symbol stub for: _fprintf
000000000079c5f0	add	x23, x23, #0x1
000000000079c5f4	ldp	x8, x9, [x20, #0x118]
000000000079c5f8	sub	x9, x9, x8
000000000079c5fc	add	x22, x22, #0x20
000000000079c600	cmp	x23, x9, asr #5
000000000079c604	b.lo	0x79c5c8
000000000079c608	ldr	w8, [x20, #0x8]
000000000079c60c	str	x8, [sp]
000000000079c610	adrp	x1, 438 ; 0x952000
000000000079c614	add	x1, x1, #0xd27 ; literal pool for: "    connRef->setRoutingCheckpoints(checkpoints%u);\n"
000000000079c618	mov	x0, x19
000000000079c61c	bl	0x889544 ; symbol stub for: _fprintf
000000000079c620	mov	w0, #0xa
000000000079c624	mov	x1, x19
000000000079c628	bl	0x889550 ; symbol stub for: _fputc
000000000079c62c	ldp	x29, x30, [sp, #0xd0]
000000000079c630	ldp	x20, x19, [sp, #0xc0]
000000000079c634	ldp	x22, x21, [sp, #0xb0]
000000000079c638	ldp	x24, x23, [sp, #0xa0]
000000000079c63c	ldp	x26, x25, [sp, #0x90]
000000000079c640	add	sp, sp, #0xe0
000000000079c644	ret
000000000079c648	b	0x79c67c
000000000079c64c	mov	x19, x0
000000000079c650	ldr	x0, [sp, #0x60]
000000000079c654	cbz	x0, 0x79c668
000000000079c658	str	x0, [sp, #0x68]
000000000079c65c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079c660	b	0x79c668
000000000079c664	mov	x19, x0
000000000079c668	ldr	x0, [sp, #0x48]
000000000079c66c	cbz	x0, 0x79c688
000000000079c670	str	x0, [sp, #0x50]
000000000079c674	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079c678	b	0x79c688
000000000079c67c	mov	x19, x0
000000000079c680	add	x0, sp, #0x38
000000000079c684	bl	__ZN5Avoid7PolygonD1Ev
000000000079c688	mov	x0, x19
000000000079c68c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Avoid::MinimumTerminalSpanningTree::commitToBridgingEdge(Avoid::EdgeInf*)`

- **符号原名**：`__ZN5Avoid27MinimumTerminalSpanningTree20commitToBridgingEdgeEPNS_7EdgeInfE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：239 行

```asm
000000000078afc4	sub	sp, sp, #0x80
000000000078afc8	stp	x26, x25, [sp, #0x30]
000000000078afcc	stp	x24, x23, [sp, #0x40]
000000000078afd0	stp	x22, x21, [sp, #0x50]
000000000078afd4	stp	x20, x19, [sp, #0x60]
000000000078afd8	stp	x29, x30, [sp, #0x70]
000000000078afdc	add	x29, sp, #0x70
000000000078afe0	mov	x23, x1
000000000078afe4	mov	x19, x0
000000000078afe8	bl	__ZN5Avoid27MinimumTerminalSpanningTree28realVerticesCountingPartnersEPNS_7EdgeInfE
000000000078afec	mov	x21, x0
000000000078aff0	mov	x20, x1
000000000078aff4	bl	__ZNK5Avoid7VertInf8treeRootEv
000000000078aff8	mov	x22, x0
000000000078affc	mov	x0, x20
000000000078b000	bl	__ZNK5Avoid7VertInf8treeRootEv
000000000078b004	cmp	x0, x22
000000000078b008	csel	x22, x0, x22, lo
000000000078b00c	mov	x0, x21
000000000078b010	bl	__ZNK5Avoid7VertInf8treeRootEv
000000000078b014	mov	x24, x0
000000000078b018	mov	x0, x20
000000000078b01c	bl	__ZNK5Avoid7VertInf8treeRootEv
000000000078b020	cmp	x24, x0
000000000078b024	csel	x8, x0, x24, lo
000000000078b028	str	x8, [sp, #0x20]
000000000078b02c	ldr	x8, [x19, #0x40]
000000000078b030	cbz	x8, 0x78b06c
000000000078b034	mov	x0, x19
000000000078b038	mov	x1, x21
000000000078b03c	mov	x2, #0x0
000000000078b040	bl	__ZN5Avoid27MinimumTerminalSpanningTree7addNodeEPNS_7VertInfEPNS_17HyperedgeTreeNodeE
000000000078b044	mov	x25, x0
000000000078b048	mov	x0, x19
000000000078b04c	mov	x1, x20
000000000078b050	mov	x2, x25
000000000078b054	bl	__ZN5Avoid27MinimumTerminalSpanningTree7addNodeEPNS_7VertInfEPNS_17HyperedgeTreeNodeE
000000000078b058	mov	x24, x0
000000000078b05c	mov	x0, x23
000000000078b060	mov	w1, #0x1
000000000078b064	bl	__ZN5Avoid7EdgeInf19setHyperedgeSegmentEb
000000000078b068	b	0x78b074
000000000078b06c	mov	x24, #0x0
000000000078b070	mov	x25, #0x0
000000000078b074	ldr	x1, [x21, #0xa8]
000000000078b078	mov	x0, x19
000000000078b07c	mov	x2, x25
000000000078b080	mov	x3, x21
000000000078b084	mov	w4, #0x1
000000000078b088	bl	__ZN5Avoid27MinimumTerminalSpanningTree24buildHyperedgeTreeToRootEPNS_7VertInfEPNS_17HyperedgeTreeNodeES2_b
000000000078b08c	ldr	x1, [x20, #0xa8]
000000000078b090	mov	x0, x19
000000000078b094	mov	x2, x24
000000000078b098	mov	x3, x20
000000000078b09c	mov	w4, #0x1
000000000078b0a0	bl	__ZN5Avoid27MinimumTerminalSpanningTree24buildHyperedgeTreeToRootEPNS_7VertInfEPNS_17HyperedgeTreeNodeES2_b
000000000078b0a4	mov	x0, x21
000000000078b0a8	bl	__ZNK5Avoid7VertInf15treeRootPointerEv
000000000078b0ac	mov	x23, x0
000000000078b0b0	mov	x0, x20
000000000078b0b4	bl	__ZNK5Avoid7VertInf15treeRootPointerEv
000000000078b0b8	mov	x24, x0
000000000078b0bc	add	x0, x19, #0x28
000000000078b0c0	add	x1, sp, #0x20
000000000078b0c4	bl	__ZNSt3__16__treeIPN5Avoid7VertInfENS_4lessIS3_EENS_9allocatorIS3_EEE14__erase_uniqueIS3_EEmRKT_
000000000078b0c8	mov	x0, x21
000000000078b0cc	mov	x1, x22
000000000078b0d0	bl	__ZN5Avoid7VertInf19makeTreeRootPointerEPS0_
000000000078b0d4	mov	x22, x0
000000000078b0d8	mov	w0, #0x18
000000000078b0dc	bl	0x889298 ; symbol stub for: __Znwm
000000000078b0e0	mov	x8, x19
000000000078b0e4	ldr	x9, [x8, #0xd0]!
000000000078b0e8	stp	x8, x22, [x0, #0x8]
000000000078b0ec	str	x9, [x0]
000000000078b0f0	str	x0, [x9, #0x8]
000000000078b0f4	str	x0, [x8]
000000000078b0f8	ldr	x8, [x19, #0xe0]
000000000078b0fc	add	x8, x8, #0x1
000000000078b100	str	x8, [x19, #0xe0]
000000000078b104	mov	x0, x20
000000000078b108	mov	x1, x22
000000000078b10c	bl	__ZN5Avoid7VertInf18setTreeRootPointerEPPS0_
000000000078b110	mov	x0, x19
000000000078b114	mov	x1, x21
000000000078b118	mov	x2, x22
000000000078b11c	bl	__ZN5Avoid27MinimumTerminalSpanningTree17resetDistsForPathEPNS_7VertInfEPS2_
000000000078b120	mov	x0, x19
000000000078b124	mov	x1, x20
000000000078b128	mov	x2, x22
000000000078b12c	bl	__ZN5Avoid27MinimumTerminalSpanningTree17resetDistsForPathEPNS_7VertInfEPS2_
000000000078b130	str	xzr, [x23]
000000000078b134	str	xzr, [x24]
000000000078b138	ldr	x8, [x19, #0x38]
000000000078b13c	cmp	x8, #0x1
000000000078b140	b.eq	0x78b32c
000000000078b144	mov	x20, x19
000000000078b148	ldp	x8, x9, [x20, #0xe8]!
000000000078b14c	sub	x8, x9, x8
000000000078b150	asr	x1, x8, #3
000000000078b154	add	x0, sp, #0x8
000000000078b158	bl	__ZNSt3__16vectorIPN5Avoid7VertInfENS_9allocatorIS3_EEEC2Em
000000000078b15c	ldp	x9, x8, [x20]
000000000078b160	subs	x8, x8, x9
000000000078b164	b.eq	0x78b1b0
000000000078b168	mov	x22, #0x0
000000000078b16c	mov	x21, #0x0
000000000078b170	asr	x8, x8, #3
000000000078b174	cmp	x8, #0x1
000000000078b178	csinc	x23, x8, xzr, hi
000000000078b17c	ldr	x8, [x20]
000000000078b180	ldr	x0, [x8, x22, lsl #3]
000000000078b184	bl	__ZNK5Avoid7VertInf8treeRootEv
000000000078b188	cbz	x0, 0x78b1a0
000000000078b18c	ldr	x8, [x20]
000000000078b190	ldr	x8, [x8, x22, lsl #3]
000000000078b194	ldr	x9, [sp, #0x8]
000000000078b198	str	x8, [x9, x21, lsl #3]
000000000078b19c	add	x21, x21, #0x1
000000000078b1a0	add	x22, x22, #0x1
000000000078b1a4	cmp	x23, x22
000000000078b1a8	b.ne	0x78b17c
000000000078b1ac	b	0x78b1b4
000000000078b1b0	mov	x21, #0x0
000000000078b1b4	add	x22, sp, #0x8
000000000078b1b8	add	x0, sp, #0x8
000000000078b1bc	mov	x1, x21
000000000078b1c0	bl	__ZNSt3__16vectorIPN5Avoid7VertInfENS_9allocatorIS3_EEE6resizeEm
000000000078b1c4	cmp	x20, x22
000000000078b1c8	b.eq	0x78b1e0
000000000078b1cc	ldp	x1, x2, [sp, #0x8]
000000000078b1d0	sub	x8, x2, x1
000000000078b1d4	asr	x3, x8, #3
000000000078b1d8	mov	x0, x20
000000000078b1dc	bl	__ZNSt3__16vectorIPN5Avoid7VertInfENS_9allocatorIS3_EEE18__assign_with_sizeB8ue170006IPS3_S8_EEvT_T0_l
000000000078b1e0	ldr	x25, [x19, #0x10]
000000000078b1e4	add	x22, x19, #0x18
000000000078b1e8	cmp	x25, x22
000000000078b1ec	b.eq	0x78b2d8
000000000078b1f0	add	x21, x19, #0xf8
000000000078b1f4	mov	x23, #0x7ffffffffffffff8
000000000078b1f8	mov	x24, #0x1fffffffffffffff
000000000078b1fc	ldp	x8, x9, [x19, #0xf0]
000000000078b200	cmp	x8, x9
000000000078b204	b.eq	0x78b218
000000000078b208	ldr	x9, [x25, #0x20]
000000000078b20c	str	x9, [x8], #0x8
000000000078b210	str	x8, [x19, #0xf0]
000000000078b214	b	0x78b2a0
000000000078b218	ldr	x9, [x20]
000000000078b21c	sub	x8, x8, x9
000000000078b220	asr	x26, x8, #3
000000000078b224	add	x9, x26, #0x1
000000000078b228	lsr	x10, x9, #61
000000000078b22c	cbnz	x10, 0x78b348
000000000078b230	asr	x10, x8, #2
000000000078b234	cmp	x10, x9
000000000078b238	csel	x9, x10, x9, hi
000000000078b23c	cmp	x8, x23
000000000078b240	csel	x1, x9, x24, lo
000000000078b244	cbz	x1, 0x78b254
000000000078b248	mov	x0, x21
000000000078b24c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid7VertInfEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000078b250	b	0x78b258
000000000078b254	mov	x0, #0x0
000000000078b258	add	x9, x0, x26, lsl #3
000000000078b25c	ldr	x8, [x25, #0x20]
000000000078b260	mov	x10, x9
000000000078b264	str	x8, [x10], #0x8
000000000078b268	ldp	x11, x8, [x19, #0xe8]
000000000078b26c	cmp	x8, x11
000000000078b270	b.eq	0x78b288
000000000078b274	ldr	x12, [x8, #-0x8]!
000000000078b278	str	x12, [x9, #-0x8]!
000000000078b27c	cmp	x8, x11
000000000078b280	b.ne	0x78b274
000000000078b284	ldr	x8, [x20]
000000000078b288	add	x11, x0, x1, lsl #3
000000000078b28c	stp	x9, x10, [x19, #0xe8]
000000000078b290	str	x11, [x19, #0xf8]
000000000078b294	cbz	x8, 0x78b2a0
000000000078b298	mov	x0, x8
000000000078b29c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000078b2a0	ldr	x9, [x25, #0x8]
000000000078b2a4	cbz	x9, 0x78b2b8
000000000078b2a8	mov	x8, x9
000000000078b2ac	ldr	x9, [x9]
000000000078b2b0	cbnz	x9, 0x78b2a8
000000000078b2b4	b	0x78b2cc
000000000078b2b8	ldr	x8, [x25, #0x10]
000000000078b2bc	ldr	x9, [x8]
000000000078b2c0	cmp	x9, x25
000000000078b2c4	mov	x25, x8
000000000078b2c8	b.ne	0x78b2b8
000000000078b2cc	mov	x25, x8
000000000078b2d0	cmp	x8, x22
000000000078b2d4	b.ne	0x78b1fc
000000000078b2d8	ldp	x20, x8, [x19, #0xe8]
000000000078b2dc	sub	x8, x8, x20
000000000078b2e0	cmp	x8, #0x9
000000000078b2e4	b.lt	0x78b31c
000000000078b2e8	asr	x19, x8, #3
000000000078b2ec	sub	x8, x19, #0x2
000000000078b2f0	lsr	x8, x8, #1
000000000078b2f4	add	x22, x8, #0x1
000000000078b2f8	add	x21, x20, x8, lsl #3
000000000078b2fc	add	x1, sp, #0x28
000000000078b300	mov	x0, x20
000000000078b304	mov	x2, x19
000000000078b308	mov	x3, x21
000000000078b30c	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN5Avoid14HeapCmpVertInfENS_11__wrap_iterIPPNS2_7VertInfEEEEEvT1_OT0_NS_15iterator_traitsISA_E15difference_typeESA_
000000000078b310	sub	x21, x21, #0x8
000000000078b314	sub	x22, x22, #0x1
000000000078b318	cbnz	x22, 0x78b2fc
000000000078b31c	ldr	x0, [sp, #0x8]
000000000078b320	cbz	x0, 0x78b32c
000000000078b324	str	x0, [sp, #0x10]
000000000078b328	bl	0x889280 ; symbol stub for: __ZdlPv
000000000078b32c	ldp	x29, x30, [sp, #0x70]
000000000078b330	ldp	x20, x19, [sp, #0x60]
000000000078b334	ldp	x22, x21, [sp, #0x50]
000000000078b338	ldp	x24, x23, [sp, #0x40]
000000000078b33c	ldp	x26, x25, [sp, #0x30]
000000000078b340	add	sp, sp, #0x80
000000000078b344	ret
000000000078b348	mov	x0, x20
000000000078b34c	bl	__ZNKSt3__16vectorIPN5Avoid7VertInfENS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
000000000078b350	brk	#0x1
000000000078b354	b	0x78b364
000000000078b358	b	0x78b364
000000000078b35c	b	0x78b364
000000000078b360	b	0x78b364
000000000078b364	mov	x19, x0
000000000078b368	ldr	x0, [sp, #0x8]
000000000078b36c	cbz	x0, 0x78b378
000000000078b370	str	x0, [sp, #0x10]
000000000078b374	bl	0x889280 ; symbol stub for: __ZdlPv
000000000078b378	mov	x0, x19
000000000078b37c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Avoid::buildConnectorRouteCheckpointCache(Avoid::Router*)`

- **符号原名**：`__ZN5Avoid34buildConnectorRouteCheckpointCacheEPNS_6RouterE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：238 行

```asm
000000000076ddd8	sub	sp, sp, #0xb0
000000000076dddc	stp	d9, d8, [sp, #0x40]
000000000076dde0	stp	x28, x27, [sp, #0x50]
000000000076dde4	stp	x26, x25, [sp, #0x60]
000000000076dde8	stp	x24, x23, [sp, #0x70]
000000000076ddec	stp	x22, x21, [sp, #0x80]
000000000076ddf0	stp	x20, x19, [sp, #0x90]
000000000076ddf4	stp	x29, x30, [sp, #0xa0]
000000000076ddf8	add	x29, sp, #0xa0
000000000076ddfc	add	x19, x0, #0x20
000000000076de00	ldr	x21, [x0, #0x28]
000000000076de04	cmp	x21, x19
000000000076de08	b.eq	0x76e120
000000000076de0c	mov	w24, #0x18
000000000076de10	adrp	x8, 498 ; 0x95f000
000000000076de14	ldr	d8, [x8, #0x3e0]
000000000076de18	mov	x26, #0x7ffffffffffffff
000000000076de1c	str	x19, [sp]
000000000076de20	ldr	x20, [x21, #0x10]
000000000076de24	mov	x0, x20
000000000076de28	bl	__ZNK5Avoid7ConnRef11routingTypeEv
000000000076de2c	cmp	w0, #0x2
000000000076de30	b.ne	0x76e114
000000000076de34	str	x21, [sp, #0x8]
000000000076de38	mov	x0, x20
000000000076de3c	bl	__ZN5Avoid7ConnRef12displayRouteEv
000000000076de40	mov	x19, x0
000000000076de44	add	x8, sp, #0x28
000000000076de48	mov	x0, x20
000000000076de4c	bl	__ZNK5Avoid7ConnRef18routingCheckpointsEv
000000000076de50	mov	x20, x19
000000000076de54	ldr	x0, [x20, #0x40]!
000000000076de58	cbz	x0, 0x76de6c
000000000076de5c	str	x0, [x19, #0x48]
000000000076de60	bl	0x889280 ; symbol stub for: __ZdlPv
000000000076de64	stp	xzr, xzr, [x20]
000000000076de68	str	xzr, [x20, #0x10]
000000000076de6c	mov	x27, #0x0
000000000076de70	add	x21, x19, #0x50
000000000076de74	stp	xzr, xzr, [x20]
000000000076de78	str	xzr, [x20, #0x10]
000000000076de7c	ldr	x8, [x19]
000000000076de80	ldr	x8, [x8, #0x20]
000000000076de84	mov	x0, x19
000000000076de88	blr	x8
000000000076de8c	cmp	x27, x0
000000000076de90	b.hs	0x76e100
000000000076de94	ldp	x8, x9, [sp, #0x28]
000000000076de98	cbz	x27, 0x76dfd0
000000000076de9c	cmp	x9, x8
000000000076dea0	b.eq	0x76e0f8
000000000076dea4	mov	x28, #0x0
000000000076dea8	sub	x22, x27, #0x1
000000000076deac	lsl	x9, x27, #1
000000000076deb0	sub	x23, x9, #0x1
000000000076deb4	ldr	x9, [x19, #0x10]
000000000076deb8	madd	x0, x22, x24, x9
000000000076debc	madd	x1, x27, x24, x9
000000000076dec0	add	x2, x8, x28, lsl #5
000000000076dec4	movi	d0, #0000000000000000
000000000076dec8	bl	__ZN5Avoid11pointOnLineERKNS_5PointES2_S2_d
000000000076decc	cbz	w0, 0x76dfbc
000000000076ded0	ldr	x8, [sp, #0x28]
000000000076ded4	add	x8, x8, x28, lsl #5
000000000076ded8	ldr	q0, [x8]
000000000076dedc	str	q0, [sp, #0x10]
000000000076dee0	ldr	x8, [x8, #0x10]
000000000076dee4	str	x8, [sp, #0x20]
000000000076dee8	ldp	x8, x9, [x19, #0x48]
000000000076deec	cmp	x8, x9
000000000076def0	b.hs	0x76df14
000000000076def4	str	x23, [x8]
000000000076def8	ldr	q0, [sp, #0x10]
000000000076defc	stur	q0, [x8, #0x8]
000000000076df00	ldr	x9, [sp, #0x20]
000000000076df04	str	x9, [x8, #0x18]
000000000076df08	add	x8, x8, #0x20
000000000076df0c	str	x8, [x19, #0x48]
000000000076df10	b	0x76dfbc
000000000076df14	ldr	x10, [x20]
000000000076df18	sub	x8, x8, x10
000000000076df1c	asr	x25, x8, #5
000000000076df20	add	x8, x25, #0x1
000000000076df24	lsr	x11, x8, #59
000000000076df28	cbnz	x11, 0x76e150
000000000076df2c	sub	x9, x9, x10
000000000076df30	asr	x10, x9, #4
000000000076df34	cmp	x10, x8
000000000076df38	csel	x8, x10, x8, hi
000000000076df3c	mov	x10, #0x7fffffffffffffe0
000000000076df40	cmp	x9, x10
000000000076df44	csel	x1, x8, x26, lo
000000000076df48	cbz	x1, 0x76df58
000000000076df4c	mov	x0, x21
000000000076df50	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairImN5Avoid5PointEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS9_m
000000000076df54	b	0x76df5c
000000000076df58	mov	x0, #0x0
000000000076df5c	add	x9, x0, x25, lsl #5
000000000076df60	str	x23, [x9]
000000000076df64	ldr	q0, [sp, #0x10]
000000000076df68	stur	q0, [x9, #0x8]
000000000076df6c	ldr	x8, [sp, #0x20]
000000000076df70	str	x8, [x9, #0x18]
000000000076df74	ldp	x10, x8, [x19, #0x40]
000000000076df78	mov	x11, x9
000000000076df7c	cmp	x8, x10
000000000076df80	b.eq	0x76dfa0
000000000076df84	ldp	q0, q1, [x8, #-0x20]
000000000076df88	stp	q0, q1, [x11, #-0x20]!
000000000076df8c	sub	x12, x8, #0x20
000000000076df90	mov	x8, x12
000000000076df94	cmp	x12, x10
000000000076df98	b.ne	0x76df84
000000000076df9c	ldr	x8, [x20]
000000000076dfa0	add	x10, x0, x1, lsl #5
000000000076dfa4	add	x9, x9, #0x20
000000000076dfa8	stp	x11, x9, [x19, #0x40]
000000000076dfac	str	x10, [x19, #0x50]
000000000076dfb0	cbz	x8, 0x76dfbc
000000000076dfb4	mov	x0, x8
000000000076dfb8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000076dfbc	add	x28, x28, #0x1
000000000076dfc0	ldp	x8, x9, [sp, #0x28]
000000000076dfc4	sub	x10, x9, x8
000000000076dfc8	cmp	x28, x10, asr #5
000000000076dfcc	b.lo	0x76deb4
000000000076dfd0	cmp	x9, x8
000000000076dfd4	b.eq	0x76e0f8
000000000076dfd8	mov	x22, #0x0
000000000076dfdc	lsl	x23, x27, #1
000000000076dfe0	ldr	x9, [x19, #0x10]
000000000076dfe4	madd	x0, x27, x24, x9
000000000076dfe8	add	x1, x8, x22, lsl #5
000000000076dfec	fmov	d0, d8
000000000076dff0	bl	__ZNK5Avoid5Point6equalsERKS0_d
000000000076dff4	cbz	w0, 0x76e0e4
000000000076dff8	ldr	x8, [sp, #0x28]
000000000076dffc	add	x8, x8, x22, lsl #5
000000000076e000	ldr	q0, [x8]
000000000076e004	str	q0, [sp, #0x10]
000000000076e008	ldr	x8, [x8, #0x10]
000000000076e00c	str	x8, [sp, #0x20]
000000000076e010	ldp	x8, x9, [x19, #0x48]
000000000076e014	cmp	x8, x9
000000000076e018	b.hs	0x76e03c
000000000076e01c	str	x23, [x8]
000000000076e020	ldr	q0, [sp, #0x10]
000000000076e024	stur	q0, [x8, #0x8]
000000000076e028	ldr	x9, [sp, #0x20]
000000000076e02c	str	x9, [x8, #0x18]
000000000076e030	add	x8, x8, #0x20
000000000076e034	str	x8, [x19, #0x48]
000000000076e038	b	0x76e0e4
000000000076e03c	ldr	x10, [x20]
000000000076e040	sub	x8, x8, x10
000000000076e044	asr	x25, x8, #5
000000000076e048	add	x8, x25, #0x1
000000000076e04c	lsr	x11, x8, #59
000000000076e050	cbnz	x11, 0x76e144
000000000076e054	sub	x9, x9, x10
000000000076e058	asr	x10, x9, #4
000000000076e05c	cmp	x10, x8
000000000076e060	csel	x8, x10, x8, hi
000000000076e064	mov	x10, #0x7fffffffffffffe0
000000000076e068	cmp	x9, x10
000000000076e06c	csel	x1, x8, x26, lo
000000000076e070	cbz	x1, 0x76e080
000000000076e074	mov	x0, x21
000000000076e078	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairImN5Avoid5PointEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS9_m
000000000076e07c	b	0x76e084
000000000076e080	mov	x0, #0x0
000000000076e084	add	x9, x0, x25, lsl #5
000000000076e088	str	x23, [x9]
000000000076e08c	ldr	q0, [sp, #0x10]
000000000076e090	stur	q0, [x9, #0x8]
000000000076e094	ldr	x8, [sp, #0x20]
000000000076e098	str	x8, [x9, #0x18]
000000000076e09c	ldp	x10, x8, [x19, #0x40]
000000000076e0a0	mov	x11, x9
000000000076e0a4	cmp	x8, x10
000000000076e0a8	b.eq	0x76e0c8
000000000076e0ac	ldp	q0, q1, [x8, #-0x20]
000000000076e0b0	stp	q0, q1, [x11, #-0x20]!
000000000076e0b4	sub	x12, x8, #0x20
000000000076e0b8	mov	x8, x12
000000000076e0bc	cmp	x12, x10
000000000076e0c0	b.ne	0x76e0ac
000000000076e0c4	ldr	x8, [x20]
000000000076e0c8	add	x10, x0, x1, lsl #5
000000000076e0cc	add	x9, x9, #0x20
000000000076e0d0	stp	x11, x9, [x19, #0x40]
000000000076e0d4	str	x10, [x19, #0x50]
000000000076e0d8	cbz	x8, 0x76e0e4
000000000076e0dc	mov	x0, x8
000000000076e0e0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000076e0e4	add	x22, x22, #0x1
000000000076e0e8	ldp	x8, x9, [sp, #0x28]
000000000076e0ec	sub	x9, x9, x8
000000000076e0f0	cmp	x22, x9, asr #5
000000000076e0f4	b.lo	0x76dfe0
000000000076e0f8	add	x27, x27, #0x1
000000000076e0fc	b	0x76de7c
000000000076e100	ldr	x0, [sp, #0x28]
000000000076e104	cbz	x0, 0x76e110
000000000076e108	str	x0, [sp, #0x30]
000000000076e10c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000076e110	ldp	x19, x21, [sp]
000000000076e114	ldr	x21, [x21, #0x8]
000000000076e118	cmp	x21, x19
000000000076e11c	b.ne	0x76de20
000000000076e120	ldp	x29, x30, [sp, #0xa0]
000000000076e124	ldp	x20, x19, [sp, #0x90]
000000000076e128	ldp	x22, x21, [sp, #0x80]
000000000076e12c	ldp	x24, x23, [sp, #0x70]
000000000076e130	ldp	x26, x25, [sp, #0x60]
000000000076e134	ldp	x28, x27, [sp, #0x50]
000000000076e138	ldp	d9, d8, [sp, #0x40]
000000000076e13c	add	sp, sp, #0xb0
000000000076e140	ret
000000000076e144	mov	x0, x20
000000000076e148	bl	__ZNKSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE20__throw_length_errorB8ue170006Ev
000000000076e14c	b	0x76e158
000000000076e150	mov	x0, x20
000000000076e154	bl	__ZNKSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE20__throw_length_errorB8ue170006Ev
000000000076e158	brk	#0x1
000000000076e15c	b	0x76e174
000000000076e160	b	0x76e174
000000000076e164	b	0x76e174
000000000076e168	b	0x76e174
000000000076e16c	b	0x76e174
000000000076e170	b	0x76e174
000000000076e174	mov	x19, x0
000000000076e178	ldr	x0, [sp, #0x28]
000000000076e17c	cbz	x0, 0x76e188
000000000076e180	str	x0, [sp, #0x30]
000000000076e184	bl	0x889280 ; symbol stub for: __ZdlPv
000000000076e188	mov	x0, x19
000000000076e18c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Avoid::Router::existsOrthogonalFixedSegmentOverlap(bool)`

- **符号原名**：`__ZN5Avoid6Router35existsOrthogonalFixedSegmentOverlapEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：230 行

```asm
0000000000796080	sub	sp, sp, #0x1a0
0000000000796084	stp	x28, x27, [sp, #0x140]
0000000000796088	stp	x26, x25, [sp, #0x150]
000000000079608c	stp	x24, x23, [sp, #0x160]
0000000000796090	stp	x22, x21, [sp, #0x170]
0000000000796094	stp	x20, x19, [sp, #0x180]
0000000000796098	stp	x29, x30, [sp, #0x190]
000000000079609c	add	x29, sp, #0x190
00000000007960a0	add	x20, x0, #0x20
00000000007960a4	ldr	x21, [x0, #0x28]
00000000007960a8	cmp	x21, x20
00000000007960ac	b.eq	0x796308
00000000007960b0	mov	x19, x1
00000000007960b4	sub	x8, x29, #0xb0
00000000007960b8	add	x10, x8, #0x10
00000000007960bc	add	x9, x8, #0x28
00000000007960c0	stp	x9, x10, [sp, #0x18]
00000000007960c4	add	x8, x8, #0x40
00000000007960c8	str	x8, [sp, #0x8]
00000000007960cc	add	x8, sp, #0x88
00000000007960d0	add	x23, x8, #0x10
00000000007960d4	add	x24, x8, #0x28
00000000007960d8	add	x25, x8, #0x40
00000000007960dc	adrp	x8, 578 ; 0x9d8000
00000000007960e0	add	x8, x8, #0x580
00000000007960e4	add	x8, x8, #0x10
00000000007960e8	str	x8, [sp, #0x10]
00000000007960ec	mov	w22, #0xa
00000000007960f0	ldr	x0, [x21, #0x10]
00000000007960f4	bl	__ZN5Avoid7ConnRef12displayRouteEv
00000000007960f8	mov	x26, x0
00000000007960fc	ldr	x8, [sp, #0x10]
0000000000796100	stur	x8, [x29, #-0xb0]
0000000000796104	ldr	w8, [x0, #0x8]
0000000000796108	stur	w8, [x29, #-0xa8]
000000000079610c	ldr	x0, [sp, #0x20]
0000000000796110	stp	xzr, xzr, [x0, #0x8]
0000000000796114	str	xzr, [x0]
0000000000796118	ldp	x1, x2, [x26, #0x10]
000000000079611c	sub	x8, x2, x1
0000000000796120	asr	x8, x8, #3
0000000000796124	mov	x9, #-0x5555555555555556
0000000000796128	movk	x9, #0xaaab
000000000079612c	mul	x3, x8, x9
0000000000796130	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000796134	ldr	x0, [sp, #0x18]
0000000000796138	stp	xzr, xzr, [x0, #0x8]
000000000079613c	str	xzr, [x0]
0000000000796140	ldp	x1, x2, [x26, #0x28]
0000000000796144	sub	x3, x2, x1
0000000000796148	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE16__init_with_sizeB8ue170006IPcS5_EEvT_T0_m
000000000079614c	ldr	x0, [sp, #0x8]
0000000000796150	stp	xzr, xzr, [x0, #0x8]
0000000000796154	str	xzr, [x0]
0000000000796158	ldp	x1, x2, [x26, #0x40]
000000000079615c	sub	x8, x2, x1
0000000000796160	asr	x3, x8, #5
0000000000796164	bl	__ZNSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
0000000000796168	ldr	x28, [x21, #0x8]
000000000079616c	cmp	x28, x20
0000000000796170	b.eq	0x7962bc
0000000000796174	ldr	x0, [x28, #0x10]
0000000000796178	bl	__ZN5Avoid7ConnRef12displayRouteEv
000000000079617c	mov	x26, x0
0000000000796180	adrp	x8, 578 ; 0x9d8000
0000000000796184	add	x8, x8, #0x580
0000000000796188	add	x8, x8, #0x10
000000000079618c	str	x8, [sp, #0x88]
0000000000796190	ldr	w8, [x0, #0x8]
0000000000796194	str	w8, [sp, #0x90]
0000000000796198	stp	xzr, xzr, [x23, #0x8]
000000000079619c	str	xzr, [x23]
00000000007961a0	ldp	x1, x2, [x0, #0x10]
00000000007961a4	sub	x8, x2, x1
00000000007961a8	asr	x8, x8, #3
00000000007961ac	mov	x9, #-0x5555555555555556
00000000007961b0	movk	x9, #0xaaab
00000000007961b4	mul	x3, x8, x9
00000000007961b8	mov	x0, x23
00000000007961bc	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000007961c0	stp	xzr, xzr, [x24, #0x8]
00000000007961c4	str	xzr, [x24]
00000000007961c8	ldp	x1, x2, [x26, #0x28]
00000000007961cc	sub	x3, x2, x1
00000000007961d0	mov	x0, x24
00000000007961d4	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE16__init_with_sizeB8ue170006IPcS5_EEvT_T0_m
00000000007961d8	stp	xzr, xzr, [x25, #0x8]
00000000007961dc	str	xzr, [x25]
00000000007961e0	ldp	x1, x2, [x26, #0x40]
00000000007961e4	sub	x8, x2, x1
00000000007961e8	asr	x3, x8, #5
00000000007961ec	mov	x0, x25
00000000007961f0	bl	__ZNSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
00000000007961f4	ldr	x4, [x21, #0x10]
00000000007961f8	ldr	x5, [x28, #0x10]
00000000007961fc	add	x0, sp, #0x28
0000000000796200	sub	x1, x29, #0xb0
0000000000796204	add	x3, sp, #0x88
0000000000796208	mov	w2, #0x1
000000000079620c	bl	__ZN5Avoid18ConnectorCrossingsC1ERNS_7PolygonEbS2_PNS_7ConnRefES4_
0000000000796210	mov	w8, #0x1
0000000000796214	strb	w8, [sp, #0x40]
0000000000796218	mov	w26, #0x1
000000000079621c	add	x0, sp, #0x88
0000000000796220	bl	__ZNK5Avoid7Polygon4sizeEv
0000000000796224	mov	x27, x0
0000000000796228	cmp	x26, x0
000000000079622c	b.hs	0x79626c
0000000000796230	add	x0, sp, #0x88
0000000000796234	bl	__ZNK5Avoid7Polygon4sizeEv
0000000000796238	add	x8, x26, #0x1
000000000079623c	cmp	x8, x0
0000000000796240	cset	w2, eq
0000000000796244	add	x0, sp, #0x28
0000000000796248	mov	x1, x26
000000000079624c	bl	__ZN5Avoid18ConnectorCrossings15countForSegmentEmb
0000000000796250	ldr	w8, [sp, #0x5c]
0000000000796254	bics	wzr, w22, w8
0000000000796258	b.ne	0x796264
000000000079625c	tbnz	w19, #0x0, 0x79626c
0000000000796260	tbz	w8, #0x2, 0x79626c
0000000000796264	add	x26, x26, #0x1
0000000000796268	b	0x79621c
000000000079626c	adrp	x8, 578 ; 0x9d8000
0000000000796270	add	x8, x8, #0x580
0000000000796274	add	x8, x8, #0x10
0000000000796278	str	x8, [sp, #0x88]
000000000079627c	ldr	x0, [sp, #0xc8]
0000000000796280	cbz	x0, 0x79628c
0000000000796284	str	x0, [sp, #0xd0]
0000000000796288	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079628c	ldr	x0, [sp, #0xb0]
0000000000796290	cbz	x0, 0x79629c
0000000000796294	str	x0, [sp, #0xb8]
0000000000796298	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079629c	ldr	x0, [sp, #0x98]
00000000007962a0	cbz	x0, 0x7962ac
00000000007962a4	str	x0, [sp, #0xa0]
00000000007962a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007962ac	cmp	x26, x27
00000000007962b0	b.lo	0x796310
00000000007962b4	ldr	x28, [x28, #0x8]
00000000007962b8	b	0x79616c
00000000007962bc	adrp	x8, 578 ; 0x9d8000
00000000007962c0	add	x8, x8, #0x580
00000000007962c4	add	x8, x8, #0x10
00000000007962c8	stur	x8, [x29, #-0xb0]
00000000007962cc	ldur	x0, [x29, #-0x70]
00000000007962d0	cbz	x0, 0x7962dc
00000000007962d4	stur	x0, [x29, #-0x68]
00000000007962d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007962dc	ldur	x0, [x29, #-0x88]
00000000007962e0	cbz	x0, 0x7962ec
00000000007962e4	stur	x0, [x29, #-0x80]
00000000007962e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007962ec	ldur	x0, [x29, #-0xa0]
00000000007962f0	cbz	x0, 0x7962fc
00000000007962f4	stur	x0, [x29, #-0x98]
00000000007962f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007962fc	ldr	x21, [x21, #0x8]
0000000000796300	cmp	x21, x20
0000000000796304	b.ne	0x7960f0
0000000000796308	mov	w0, #0x0
000000000079630c	b	0x796354
0000000000796310	adrp	x8, 578 ; 0x9d8000
0000000000796314	add	x8, x8, #0x580
0000000000796318	add	x8, x8, #0x10
000000000079631c	stur	x8, [x29, #-0xb0]
0000000000796320	ldur	x0, [x29, #-0x70]
0000000000796324	cbz	x0, 0x796330
0000000000796328	stur	x0, [x29, #-0x68]
000000000079632c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796330	ldur	x0, [x29, #-0x88]
0000000000796334	cbz	x0, 0x796340
0000000000796338	stur	x0, [x29, #-0x80]
000000000079633c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796340	ldur	x0, [x29, #-0xa0]
0000000000796344	cbz	x0, 0x796350
0000000000796348	stur	x0, [x29, #-0x98]
000000000079634c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796350	mov	w0, #0x1
0000000000796354	ldp	x29, x30, [sp, #0x190]
0000000000796358	ldp	x20, x19, [sp, #0x180]
000000000079635c	ldp	x22, x21, [sp, #0x170]
0000000000796360	ldp	x24, x23, [sp, #0x160]
0000000000796364	ldp	x26, x25, [sp, #0x150]
0000000000796368	ldp	x28, x27, [sp, #0x140]
000000000079636c	add	sp, sp, #0x1a0
0000000000796370	ret
0000000000796374	mov	x19, x0
0000000000796378	b	0x7963f0
000000000079637c	mov	x19, x0
0000000000796380	b	0x796400
0000000000796384	b	0x7963c4
0000000000796388	mov	x19, x0
000000000079638c	ldr	x0, [sp, #0xb0]
0000000000796390	cbz	x0, 0x7963a4
0000000000796394	str	x0, [sp, #0xb8]
0000000000796398	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079639c	b	0x7963a4
00000000007963a0	mov	x19, x0
00000000007963a4	ldr	x0, [sp, #0x98]
00000000007963a8	cbz	x0, 0x7963d0
00000000007963ac	str	x0, [sp, #0xa0]
00000000007963b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007963b4	b	0x7963d0
00000000007963b8	mov	x19, x0
00000000007963bc	b	0x7963d0
00000000007963c0	b	0x7963c4
00000000007963c4	mov	x19, x0
00000000007963c8	add	x0, sp, #0x88
00000000007963cc	bl	__ZN5Avoid7PolygonD1Ev
00000000007963d0	adrp	x8, 578 ; 0x9d8000
00000000007963d4	add	x8, x8, #0x580
00000000007963d8	add	x8, x8, #0x10
00000000007963dc	stur	x8, [x29, #-0xb0]
00000000007963e0	ldur	x0, [x29, #-0x70]
00000000007963e4	cbz	x0, 0x7963f0
00000000007963e8	stur	x0, [x29, #-0x68]
00000000007963ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007963f0	ldur	x0, [x29, #-0x88]
00000000007963f4	cbz	x0, 0x796400
00000000007963f8	stur	x0, [x29, #-0x80]
00000000007963fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796400	ldur	x0, [x29, #-0xa0]
0000000000796404	cbz	x0, 0x796410
0000000000796408	stur	x0, [x29, #-0x98]
000000000079640c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796410	mov	x0, x19
0000000000796414	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Avoid::Block::findMinInConstraint()`

- **符号原名**：`__ZN5Avoid5Block19findMinInConstraintEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：222 行

```asm
000000000078221c	sub	sp, sp, #0x70
0000000000782220	stp	x26, x25, [sp, #0x20]
0000000000782224	stp	x24, x23, [sp, #0x30]
0000000000782228	stp	x22, x21, [sp, #0x40]
000000000078222c	stp	x20, x19, [sp, #0x50]
0000000000782230	stp	x29, x30, [sp, #0x60]
0000000000782234	add	x29, sp, #0x60
0000000000782238	stp	xzr, xzr, [sp, #0x8]
000000000078223c	str	xzr, [sp]
0000000000782240	ldr	x8, [x0, #0x40]
0000000000782244	ldr	x21, [x8]
0000000000782248	mov	x25, x8
000000000078224c	ldr	x26, [x25, #0x8]!
0000000000782250	cmp	x21, x26
0000000000782254	b.eq	0x78250c
0000000000782258	mov	x19, x0
000000000078225c	mov	x9, sp
0000000000782260	add	x20, x9, #0x10
0000000000782264	mov	x22, #0x7ffffffffffffff8
0000000000782268	mov	x23, #0x1fffffffffffffff
000000000078226c	ldr	x24, [x21]
0000000000782270	ldp	x9, x10, [x24]
0000000000782274	ldr	x9, [x9, #0x30]
0000000000782278	ldr	x10, [x10, #0x30]
000000000078227c	cmp	x9, x10
0000000000782280	b.eq	0x7822e4
0000000000782284	ldr	x10, [x24, #0x20]
0000000000782288	ldr	x9, [x9, #0x38]
000000000078228c	cmp	x10, x9
0000000000782290	b.ge	0x78240c
0000000000782294	sub	x8, x26, x21
0000000000782298	cmp	x8, #0x9
000000000078229c	b.lt	0x782338
00000000007822a0	lsr	x2, x8, #3
00000000007822a4	add	x1, sp, #0x18
00000000007822a8	mov	x0, x21
00000000007822ac	bl	__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyERN5Avoid18CompareConstraintsENS_11__wrap_iterIPPNS2_10ConstraintEEEEET1_SA_OT0_NS_15iterator_traitsISA_E15difference_typeE
00000000007822b0	mov	x1, x0
00000000007822b4	sub	x8, x26, #0x8
00000000007822b8	cmp	x8, x1
00000000007822bc	b.eq	0x782334
00000000007822c0	ldr	x9, [x8]
00000000007822c4	str	x9, [x1], #0x8
00000000007822c8	str	x24, [x8]
00000000007822cc	sub	x8, x1, x21
00000000007822d0	asr	x3, x8, #3
00000000007822d4	add	x2, sp, #0x18
00000000007822d8	mov	x0, x21
00000000007822dc	bl	__ZNSt3__19__sift_upB8ue170006INS_17_ClassicAlgPolicyERN5Avoid18CompareConstraintsENS_11__wrap_iterIPPNS2_10ConstraintEEEEEvT1_SA_OT0_NS_15iterator_traitsISA_E15difference_typeE
00000000007822e0	b	0x782338
00000000007822e4	sub	x8, x26, x21
00000000007822e8	cmp	x8, #0x9
00000000007822ec	b.lt	0x7823e8
00000000007822f0	lsr	x2, x8, #3
00000000007822f4	add	x1, sp, #0x18
00000000007822f8	mov	x0, x21
00000000007822fc	bl	__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyERN5Avoid18CompareConstraintsENS_11__wrap_iterIPPNS2_10ConstraintEEEEET1_SA_OT0_NS_15iterator_traitsISA_E15difference_typeE
0000000000782300	mov	x1, x0
0000000000782304	sub	x8, x26, #0x8
0000000000782308	cmp	x8, x1
000000000078230c	b.eq	0x7823e4
0000000000782310	ldr	x9, [x8]
0000000000782314	str	x9, [x1], #0x8
0000000000782318	str	x24, [x8]
000000000078231c	sub	x8, x1, x21
0000000000782320	asr	x3, x8, #3
0000000000782324	add	x2, sp, #0x18
0000000000782328	mov	x0, x21
000000000078232c	bl	__ZNSt3__19__sift_upB8ue170006INS_17_ClassicAlgPolicyERN5Avoid18CompareConstraintsENS_11__wrap_iterIPPNS2_10ConstraintEEEEEvT1_SA_OT0_NS_15iterator_traitsISA_E15difference_typeE
0000000000782330	b	0x7823e8
0000000000782334	str	x24, [x1]
0000000000782338	ldr	x8, [x25]
000000000078233c	sub	x8, x8, #0x8
0000000000782340	str	x8, [x25]
0000000000782344	ldp	x8, x9, [sp, #0x8]
0000000000782348	cmp	x8, x9
000000000078234c	b.eq	0x78235c
0000000000782350	str	x24, [x8], #0x8
0000000000782354	str	x8, [sp, #0x8]
0000000000782358	b	0x7823f4
000000000078235c	ldr	x9, [sp]
0000000000782360	sub	x8, x8, x9
0000000000782364	asr	x21, x8, #3
0000000000782368	add	x9, x21, #0x1
000000000078236c	lsr	x10, x9, #61
0000000000782370	cbnz	x10, 0x782560
0000000000782374	asr	x10, x8, #2
0000000000782378	cmp	x10, x9
000000000078237c	csel	x9, x10, x9, hi
0000000000782380	cmp	x8, x22
0000000000782384	csel	x1, x9, x23, lo
0000000000782388	cbz	x1, 0x782398
000000000078238c	mov	x0, x20
0000000000782390	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid10ConstraintEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000782394	b	0x78239c
0000000000782398	mov	x0, #0x0
000000000078239c	add	x9, x0, x21, lsl #3
00000000007823a0	mov	x10, x9
00000000007823a4	str	x24, [x10], #0x8
00000000007823a8	ldp	x11, x8, [sp]
00000000007823ac	cmp	x8, x11
00000000007823b0	b.eq	0x7823c8
00000000007823b4	ldr	x12, [x8, #-0x8]!
00000000007823b8	str	x12, [x9, #-0x8]!
00000000007823bc	cmp	x8, x11
00000000007823c0	b.ne	0x7823b4
00000000007823c4	ldr	x8, [sp]
00000000007823c8	add	x11, x0, x1, lsl #3
00000000007823cc	stp	x9, x10, [sp]
00000000007823d0	str	x11, [sp, #0x10]
00000000007823d4	cbz	x8, 0x7823f4
00000000007823d8	mov	x0, x8
00000000007823dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007823e0	b	0x7823f4
00000000007823e4	str	x24, [x8]
00000000007823e8	ldr	x8, [x25]
00000000007823ec	sub	x8, x8, #0x8
00000000007823f0	str	x8, [x25]
00000000007823f4	ldr	x8, [x19, #0x40]
00000000007823f8	ldr	x21, [x8]
00000000007823fc	mov	x25, x8
0000000000782400	ldr	x26, [x25, #0x8]!
0000000000782404	cmp	x21, x26
0000000000782408	b.ne	0x78226c
000000000078240c	ldp	x22, x9, [sp]
0000000000782410	cmp	x22, x9
0000000000782414	b.eq	0x78250c
0000000000782418	mov	x21, #0x7ffffffffffffff8
000000000078241c	mov	x23, #0x1fffffffffffffff
0000000000782420	ldr	x24, [x22]
0000000000782424	ldr	x8, [x19, #0x50]
0000000000782428	ldr	x8, [x8]
000000000078242c	str	x8, [x24, #0x20]
0000000000782430	ldr	x20, [x19, #0x40]
0000000000782434	ldr	x1, [x20, #0x8]
0000000000782438	mov	x0, x20
000000000078243c	ldr	x8, [x0, #0x10]!
0000000000782440	cmp	x1, x8
0000000000782444	b.eq	0x782454
0000000000782448	str	x24, [x1], #0x8
000000000078244c	str	x1, [x20, #0x8]
0000000000782450	b	0x7824e0
0000000000782454	ldr	x8, [x20]
0000000000782458	sub	x8, x1, x8
000000000078245c	asr	x25, x8, #3
0000000000782460	add	x9, x25, #0x1
0000000000782464	lsr	x10, x9, #61
0000000000782468	cbnz	x10, 0x782554
000000000078246c	asr	x10, x8, #2
0000000000782470	cmp	x10, x9
0000000000782474	csel	x9, x10, x9, hi
0000000000782478	cmp	x8, x21
000000000078247c	csel	x1, x9, x23, lo
0000000000782480	cbz	x1, 0x782490
0000000000782484	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN5Avoid10ConstraintEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000782488	mov	x8, x1
000000000078248c	b	0x782498
0000000000782490	mov	x0, #0x0
0000000000782494	mov	x8, #0x0
0000000000782498	add	x10, x0, x25, lsl #3
000000000078249c	mov	x1, x10
00000000007824a0	str	x24, [x1], #0x8
00000000007824a4	ldp	x11, x9, [x20]
00000000007824a8	cmp	x9, x11
00000000007824ac	b.eq	0x7824c4
00000000007824b0	ldr	x12, [x9, #-0x8]!
00000000007824b4	str	x12, [x10, #-0x8]!
00000000007824b8	cmp	x9, x11
00000000007824bc	b.ne	0x7824b0
00000000007824c0	ldr	x9, [x20]
00000000007824c4	add	x8, x0, x8, lsl #3
00000000007824c8	stp	x10, x1, [x20]
00000000007824cc	str	x8, [x20, #0x10]
00000000007824d0	cbz	x9, 0x7824e0
00000000007824d4	mov	x0, x9
00000000007824d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007824dc	ldr	x1, [x20, #0x8]
00000000007824e0	ldr	x0, [x20]
00000000007824e4	sub	x8, x1, x0
00000000007824e8	asr	x3, x8, #3
00000000007824ec	add	x2, sp, #0x18
00000000007824f0	bl	__ZNSt3__19__sift_upB8ue170006INS_17_ClassicAlgPolicyERN5Avoid18CompareConstraintsENS_11__wrap_iterIPPNS2_10ConstraintEEEEEvT1_SA_OT0_NS_15iterator_traitsISA_E15difference_typeE
00000000007824f4	add	x22, x22, #0x8
00000000007824f8	ldr	x8, [sp, #0x8]
00000000007824fc	cmp	x22, x8
0000000000782500	b.ne	0x782420
0000000000782504	ldr	x8, [x19, #0x40]
0000000000782508	ldr	x21, [x8]
000000000078250c	ldr	x8, [x8, #0x8]
0000000000782510	cmp	x21, x8
0000000000782514	b.eq	0x782520
0000000000782518	ldr	x19, [x21]
000000000078251c	b	0x782524
0000000000782520	mov	x19, #0x0
0000000000782524	ldr	x0, [sp]
0000000000782528	cbz	x0, 0x782534
000000000078252c	str	x0, [sp, #0x8]
0000000000782530	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000782534	mov	x0, x19
0000000000782538	ldp	x29, x30, [sp, #0x60]
000000000078253c	ldp	x20, x19, [sp, #0x50]
0000000000782540	ldp	x22, x21, [sp, #0x40]
0000000000782544	ldp	x24, x23, [sp, #0x30]
0000000000782548	ldp	x26, x25, [sp, #0x20]
000000000078254c	add	sp, sp, #0x70
0000000000782550	ret
0000000000782554	mov	x0, x20
0000000000782558	bl	__ZNKSt3__16vectorIPN5Avoid10ConstraintENS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
000000000078255c	b	0x782568
0000000000782560	mov	x0, sp
0000000000782564	bl	__ZNKSt3__16vectorIPN5Avoid10ConstraintENS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
0000000000782568	brk	#0x1
000000000078256c	b	0x782578
0000000000782570	b	0x782578
0000000000782574	b	0x782578
0000000000782578	mov	x19, x0
000000000078257c	ldr	x0, [sp]
0000000000782580	cbz	x0, 0x78258c
0000000000782584	str	x0, [sp, #0x8]
0000000000782588	bl	0x889280 ; symbol stub for: __ZdlPv
000000000078258c	mov	x0, x19
0000000000782590	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Avoid::Router::existsOrthogonalSegmentOverlap(bool)`

- **符号原名**：`__ZN5Avoid6Router30existsOrthogonalSegmentOverlapEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：218 行

```asm
0000000000795d18	sub	sp, sp, #0x1a0
0000000000795d1c	stp	x28, x27, [sp, #0x140]
0000000000795d20	stp	x26, x25, [sp, #0x150]
0000000000795d24	stp	x24, x23, [sp, #0x160]
0000000000795d28	stp	x22, x21, [sp, #0x170]
0000000000795d2c	stp	x20, x19, [sp, #0x180]
0000000000795d30	stp	x29, x30, [sp, #0x190]
0000000000795d34	add	x29, sp, #0x190
0000000000795d38	add	x20, x0, #0x20
0000000000795d3c	ldr	x21, [x0, #0x28]
0000000000795d40	cmp	x21, x20
0000000000795d44	b.eq	0x795f80
0000000000795d48	mov	x19, x1
0000000000795d4c	sub	x8, x29, #0xb0
0000000000795d50	add	x10, x8, #0x10
0000000000795d54	add	x9, x8, #0x28
0000000000795d58	stp	x9, x10, [sp, #0x18]
0000000000795d5c	add	x8, x8, #0x40
0000000000795d60	str	x8, [sp, #0x8]
0000000000795d64	add	x8, sp, #0x88
0000000000795d68	add	x23, x8, #0x10
0000000000795d6c	add	x24, x8, #0x28
0000000000795d70	add	x25, x8, #0x40
0000000000795d74	adrp	x28, 579 ; 0x9d8000
0000000000795d78	add	x28, x28, #0x580
0000000000795d7c	add	x8, x28, #0x10
0000000000795d80	str	x8, [sp, #0x10]
0000000000795d84	ldr	x0, [x21, #0x10]
0000000000795d88	bl	__ZN5Avoid7ConnRef12displayRouteEv
0000000000795d8c	mov	x26, x0
0000000000795d90	ldr	x8, [sp, #0x10]
0000000000795d94	stur	x8, [x29, #-0xb0]
0000000000795d98	ldr	w8, [x0, #0x8]
0000000000795d9c	stur	w8, [x29, #-0xa8]
0000000000795da0	ldr	x0, [sp, #0x20]
0000000000795da4	stp	xzr, xzr, [x0, #0x8]
0000000000795da8	str	xzr, [x0]
0000000000795dac	ldp	x1, x2, [x26, #0x10]
0000000000795db0	sub	x8, x2, x1
0000000000795db4	asr	x8, x8, #3
0000000000795db8	mov	x9, #-0x5555555555555556
0000000000795dbc	movk	x9, #0xaaab
0000000000795dc0	mul	x3, x8, x9
0000000000795dc4	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000795dc8	ldr	x0, [sp, #0x18]
0000000000795dcc	stp	xzr, xzr, [x0, #0x8]
0000000000795dd0	str	xzr, [x0]
0000000000795dd4	ldp	x1, x2, [x26, #0x28]
0000000000795dd8	sub	x3, x2, x1
0000000000795ddc	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE16__init_with_sizeB8ue170006IPcS5_EEvT_T0_m
0000000000795de0	ldr	x0, [sp, #0x8]
0000000000795de4	stp	xzr, xzr, [x0, #0x8]
0000000000795de8	str	xzr, [x0]
0000000000795dec	ldp	x1, x2, [x26, #0x40]
0000000000795df0	sub	x8, x2, x1
0000000000795df4	asr	x3, x8, #5
0000000000795df8	bl	__ZNSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
0000000000795dfc	ldr	x22, [x21, #0x8]
0000000000795e00	cmp	x22, x20
0000000000795e04	b.eq	0x795f3c
0000000000795e08	ldr	x0, [x22, #0x10]
0000000000795e0c	bl	__ZN5Avoid7ConnRef12displayRouteEv
0000000000795e10	mov	x26, x0
0000000000795e14	add	x8, x28, #0x10
0000000000795e18	str	x8, [sp, #0x88]
0000000000795e1c	ldr	w8, [x0, #0x8]
0000000000795e20	str	w8, [sp, #0x90]
0000000000795e24	stp	xzr, xzr, [x23, #0x8]
0000000000795e28	str	xzr, [x23]
0000000000795e2c	ldp	x1, x2, [x0, #0x10]
0000000000795e30	sub	x8, x2, x1
0000000000795e34	asr	x8, x8, #3
0000000000795e38	mov	x9, #-0x5555555555555556
0000000000795e3c	movk	x9, #0xaaab
0000000000795e40	mul	x3, x8, x9
0000000000795e44	mov	x0, x23
0000000000795e48	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000795e4c	stp	xzr, xzr, [x24, #0x8]
0000000000795e50	str	xzr, [x24]
0000000000795e54	ldp	x1, x2, [x26, #0x28]
0000000000795e58	sub	x3, x2, x1
0000000000795e5c	mov	x0, x24
0000000000795e60	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE16__init_with_sizeB8ue170006IPcS5_EEvT_T0_m
0000000000795e64	stp	xzr, xzr, [x25, #0x8]
0000000000795e68	str	xzr, [x25]
0000000000795e6c	ldp	x1, x2, [x26, #0x40]
0000000000795e70	sub	x8, x2, x1
0000000000795e74	asr	x3, x8, #5
0000000000795e78	mov	x0, x25
0000000000795e7c	bl	__ZNSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
0000000000795e80	ldr	x4, [x21, #0x10]
0000000000795e84	ldr	x5, [x22, #0x10]
0000000000795e88	add	x0, sp, #0x28
0000000000795e8c	sub	x1, x29, #0xb0
0000000000795e90	add	x3, sp, #0x88
0000000000795e94	mov	w2, #0x1
0000000000795e98	bl	__ZN5Avoid18ConnectorCrossingsC1ERNS_7PolygonEbS2_PNS_7ConnRefES4_
0000000000795e9c	mov	w8, #0x1
0000000000795ea0	strb	w8, [sp, #0x40]
0000000000795ea4	mov	w26, #0x1
0000000000795ea8	add	x0, sp, #0x88
0000000000795eac	bl	__ZNK5Avoid7Polygon4sizeEv
0000000000795eb0	mov	x27, x0
0000000000795eb4	cmp	x26, x0
0000000000795eb8	b.hs	0x795ef4
0000000000795ebc	add	x0, sp, #0x88
0000000000795ec0	bl	__ZNK5Avoid7Polygon4sizeEv
0000000000795ec4	add	x8, x26, #0x1
0000000000795ec8	cmp	x8, x0
0000000000795ecc	cset	w2, eq
0000000000795ed0	add	x0, sp, #0x28
0000000000795ed4	mov	x1, x26
0000000000795ed8	bl	__ZN5Avoid18ConnectorCrossings15countForSegmentEmb
0000000000795edc	ldr	w8, [sp, #0x5c]
0000000000795ee0	tbz	w8, #0x1, 0x795eec
0000000000795ee4	tbnz	w19, #0x0, 0x795ef4
0000000000795ee8	tbz	w8, #0x2, 0x795ef4
0000000000795eec	add	x26, x26, #0x1
0000000000795ef0	b	0x795ea8
0000000000795ef4	add	x8, x28, #0x10
0000000000795ef8	str	x8, [sp, #0x88]
0000000000795efc	ldr	x0, [sp, #0xc8]
0000000000795f00	cbz	x0, 0x795f0c
0000000000795f04	str	x0, [sp, #0xd0]
0000000000795f08	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000795f0c	ldr	x0, [sp, #0xb0]
0000000000795f10	cbz	x0, 0x795f1c
0000000000795f14	str	x0, [sp, #0xb8]
0000000000795f18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000795f1c	ldr	x0, [sp, #0x98]
0000000000795f20	cbz	x0, 0x795f2c
0000000000795f24	str	x0, [sp, #0xa0]
0000000000795f28	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000795f2c	cmp	x26, x27
0000000000795f30	b.lo	0x795f88
0000000000795f34	ldr	x22, [x22, #0x8]
0000000000795f38	b	0x795e00
0000000000795f3c	add	x8, x28, #0x10
0000000000795f40	stur	x8, [x29, #-0xb0]
0000000000795f44	ldur	x0, [x29, #-0x70]
0000000000795f48	cbz	x0, 0x795f54
0000000000795f4c	stur	x0, [x29, #-0x68]
0000000000795f50	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000795f54	ldur	x0, [x29, #-0x88]
0000000000795f58	cbz	x0, 0x795f64
0000000000795f5c	stur	x0, [x29, #-0x80]
0000000000795f60	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000795f64	ldur	x0, [x29, #-0xa0]
0000000000795f68	cbz	x0, 0x795f74
0000000000795f6c	stur	x0, [x29, #-0x98]
0000000000795f70	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000795f74	ldr	x21, [x21, #0x8]
0000000000795f78	cmp	x21, x20
0000000000795f7c	b.ne	0x795d84
0000000000795f80	mov	w0, #0x0
0000000000795f84	b	0x795fc4
0000000000795f88	add	x8, x28, #0x10
0000000000795f8c	stur	x8, [x29, #-0xb0]
0000000000795f90	ldur	x0, [x29, #-0x70]
0000000000795f94	cbz	x0, 0x795fa0
0000000000795f98	stur	x0, [x29, #-0x68]
0000000000795f9c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000795fa0	ldur	x0, [x29, #-0x88]
0000000000795fa4	cbz	x0, 0x795fb0
0000000000795fa8	stur	x0, [x29, #-0x80]
0000000000795fac	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000795fb0	ldur	x0, [x29, #-0xa0]
0000000000795fb4	cbz	x0, 0x795fc0
0000000000795fb8	stur	x0, [x29, #-0x98]
0000000000795fbc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000795fc0	mov	w0, #0x1
0000000000795fc4	ldp	x29, x30, [sp, #0x190]
0000000000795fc8	ldp	x20, x19, [sp, #0x180]
0000000000795fcc	ldp	x22, x21, [sp, #0x170]
0000000000795fd0	ldp	x24, x23, [sp, #0x160]
0000000000795fd4	ldp	x26, x25, [sp, #0x150]
0000000000795fd8	ldp	x28, x27, [sp, #0x140]
0000000000795fdc	add	sp, sp, #0x1a0
0000000000795fe0	ret
0000000000795fe4	mov	x19, x0
0000000000795fe8	b	0x796058
0000000000795fec	mov	x19, x0
0000000000795ff0	b	0x796068
0000000000795ff4	b	0x796034
0000000000795ff8	mov	x19, x0
0000000000795ffc	ldr	x0, [sp, #0xb0]
0000000000796000	cbz	x0, 0x796014
0000000000796004	str	x0, [sp, #0xb8]
0000000000796008	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079600c	b	0x796014
0000000000796010	mov	x19, x0
0000000000796014	ldr	x0, [sp, #0x98]
0000000000796018	cbz	x0, 0x796040
000000000079601c	str	x0, [sp, #0xa0]
0000000000796020	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796024	b	0x796040
0000000000796028	mov	x19, x0
000000000079602c	b	0x796040
0000000000796030	b	0x796034
0000000000796034	mov	x19, x0
0000000000796038	add	x0, sp, #0x88
000000000079603c	bl	__ZN5Avoid7PolygonD1Ev
0000000000796040	add	x8, x28, #0x10
0000000000796044	stur	x8, [x29, #-0xb0]
0000000000796048	ldur	x0, [x29, #-0x70]
000000000079604c	cbz	x0, 0x796058
0000000000796050	stur	x0, [x29, #-0x68]
0000000000796054	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796058	ldur	x0, [x29, #-0x88]
000000000079605c	cbz	x0, 0x796068
0000000000796060	stur	x0, [x29, #-0x80]
0000000000796064	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796068	ldur	x0, [x29, #-0xa0]
000000000079606c	cbz	x0, 0x796078
0000000000796070	stur	x0, [x29, #-0x98]
0000000000796074	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796078	mov	x0, x19
000000000079607c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Avoid::Router::existsCrossings(bool)`

- **符号原名**：`__ZN5Avoid6Router15existsCrossingsEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：218 行

```asm
0000000000796760	sub	sp, sp, #0x1a0
0000000000796764	stp	x28, x27, [sp, #0x140]
0000000000796768	stp	x26, x25, [sp, #0x150]
000000000079676c	stp	x24, x23, [sp, #0x160]
0000000000796770	stp	x22, x21, [sp, #0x170]
0000000000796774	stp	x20, x19, [sp, #0x180]
0000000000796778	stp	x29, x30, [sp, #0x190]
000000000079677c	add	x29, sp, #0x190
0000000000796780	add	x21, x0, #0x20
0000000000796784	ldr	x22, [x0, #0x28]
0000000000796788	cmp	x22, x21
000000000079678c	b.eq	0x7969e4
0000000000796790	mov	x19, x1
0000000000796794	mov	w20, #0x0
0000000000796798	sub	x8, x29, #0xb0
000000000079679c	add	x10, x8, #0x10
00000000007967a0	add	x9, x8, #0x28
00000000007967a4	stp	x9, x10, [sp, #0x18]
00000000007967a8	add	x8, x8, #0x40
00000000007967ac	str	x8, [sp, #0x8]
00000000007967b0	add	x8, sp, #0x88
00000000007967b4	add	x24, x8, #0x10
00000000007967b8	add	x25, x8, #0x28
00000000007967bc	add	x26, x8, #0x40
00000000007967c0	adrp	x8, 578 ; 0x9d8000
00000000007967c4	add	x8, x8, #0x580
00000000007967c8	add	x8, x8, #0x10
00000000007967cc	str	x8, [sp, #0x10]
00000000007967d0	ldr	x0, [x22, #0x10]
00000000007967d4	bl	__ZN5Avoid7ConnRef12displayRouteEv
00000000007967d8	mov	x27, x0
00000000007967dc	ldr	x8, [sp, #0x10]
00000000007967e0	stur	x8, [x29, #-0xb0]
00000000007967e4	ldr	w8, [x0, #0x8]
00000000007967e8	stur	w8, [x29, #-0xa8]
00000000007967ec	ldr	x0, [sp, #0x20]
00000000007967f0	stp	xzr, xzr, [x0, #0x8]
00000000007967f4	str	xzr, [x0]
00000000007967f8	ldp	x1, x2, [x27, #0x10]
00000000007967fc	sub	x8, x2, x1
0000000000796800	asr	x8, x8, #3
0000000000796804	mov	x9, #-0x5555555555555556
0000000000796808	movk	x9, #0xaaab
000000000079680c	mul	x3, x8, x9
0000000000796810	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000796814	ldr	x0, [sp, #0x18]
0000000000796818	stp	xzr, xzr, [x0, #0x8]
000000000079681c	str	xzr, [x0]
0000000000796820	ldp	x1, x2, [x27, #0x28]
0000000000796824	sub	x3, x2, x1
0000000000796828	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE16__init_with_sizeB8ue170006IPcS5_EEvT_T0_m
000000000079682c	ldr	x0, [sp, #0x8]
0000000000796830	stp	xzr, xzr, [x0, #0x8]
0000000000796834	str	xzr, [x0]
0000000000796838	ldp	x1, x2, [x27, #0x40]
000000000079683c	sub	x8, x2, x1
0000000000796840	asr	x3, x8, #5
0000000000796844	bl	__ZNSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
0000000000796848	ldr	x23, [x22, #0x8]
000000000079684c	cmp	x23, x21
0000000000796850	b.eq	0x796994
0000000000796854	ldr	x0, [x23, #0x10]
0000000000796858	bl	__ZN5Avoid7ConnRef12displayRouteEv
000000000079685c	mov	x27, x0
0000000000796860	adrp	x8, 578 ; 0x9d8000
0000000000796864	add	x8, x8, #0x580
0000000000796868	add	x8, x8, #0x10
000000000079686c	str	x8, [sp, #0x88]
0000000000796870	ldr	w8, [x0, #0x8]
0000000000796874	str	w8, [sp, #0x90]
0000000000796878	stp	xzr, xzr, [x24, #0x8]
000000000079687c	str	xzr, [x24]
0000000000796880	ldp	x1, x2, [x0, #0x10]
0000000000796884	sub	x8, x2, x1
0000000000796888	asr	x8, x8, #3
000000000079688c	mov	x9, #-0x5555555555555556
0000000000796890	movk	x9, #0xaaab
0000000000796894	mul	x3, x8, x9
0000000000796898	mov	x0, x24
000000000079689c	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000007968a0	stp	xzr, xzr, [x25, #0x8]
00000000007968a4	str	xzr, [x25]
00000000007968a8	ldp	x1, x2, [x27, #0x28]
00000000007968ac	sub	x3, x2, x1
00000000007968b0	mov	x0, x25
00000000007968b4	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE16__init_with_sizeB8ue170006IPcS5_EEvT_T0_m
00000000007968b8	stp	xzr, xzr, [x26, #0x8]
00000000007968bc	str	xzr, [x26]
00000000007968c0	ldp	x1, x2, [x27, #0x40]
00000000007968c4	sub	x8, x2, x1
00000000007968c8	asr	x3, x8, #5
00000000007968cc	mov	x0, x26
00000000007968d0	bl	__ZNSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
00000000007968d4	cbz	w19, 0x7968e4
00000000007968d8	ldr	x4, [x22, #0x10]
00000000007968dc	ldr	x5, [x23, #0x10]
00000000007968e0	b	0x7968ec
00000000007968e4	mov	x4, #0x0
00000000007968e8	mov	x5, #0x0
00000000007968ec	add	x0, sp, #0x28
00000000007968f0	sub	x1, x29, #0xb0
00000000007968f4	add	x3, sp, #0x88
00000000007968f8	mov	w2, #0x1
00000000007968fc	bl	__ZN5Avoid18ConnectorCrossingsC1ERNS_7PolygonEbS2_PNS_7ConnRefES4_
0000000000796900	mov	w8, #0x1
0000000000796904	strb	w8, [sp, #0x40]
0000000000796908	mov	w28, #0x1
000000000079690c	add	x0, sp, #0x88
0000000000796910	bl	__ZNK5Avoid7Polygon4sizeEv
0000000000796914	cmp	x28, x0
0000000000796918	b.hs	0x79694c
000000000079691c	add	x0, sp, #0x88
0000000000796920	bl	__ZNK5Avoid7Polygon4sizeEv
0000000000796924	add	x27, x28, #0x1
0000000000796928	cmp	x27, x0
000000000079692c	cset	w2, eq
0000000000796930	add	x0, sp, #0x28
0000000000796934	mov	x1, x28
0000000000796938	bl	__ZN5Avoid18ConnectorCrossings15countForSegmentEmb
000000000079693c	ldr	w8, [sp, #0x58]
0000000000796940	add	w20, w8, w20
0000000000796944	mov	x28, x27
0000000000796948	b	0x79690c
000000000079694c	adrp	x8, 578 ; 0x9d8000
0000000000796950	add	x8, x8, #0x580
0000000000796954	add	x8, x8, #0x10
0000000000796958	str	x8, [sp, #0x88]
000000000079695c	ldr	x0, [sp, #0xc8]
0000000000796960	cbz	x0, 0x79696c
0000000000796964	str	x0, [sp, #0xd0]
0000000000796968	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079696c	ldr	x0, [sp, #0xb0]
0000000000796970	cbz	x0, 0x79697c
0000000000796974	str	x0, [sp, #0xb8]
0000000000796978	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079697c	ldr	x0, [sp, #0x98]
0000000000796980	cbz	x0, 0x79698c
0000000000796984	str	x0, [sp, #0xa0]
0000000000796988	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079698c	ldr	x23, [x23, #0x8]
0000000000796990	b	0x79684c
0000000000796994	adrp	x8, 578 ; 0x9d8000
0000000000796998	add	x8, x8, #0x580
000000000079699c	add	x8, x8, #0x10
00000000007969a0	stur	x8, [x29, #-0xb0]
00000000007969a4	ldur	x0, [x29, #-0x70]
00000000007969a8	cbz	x0, 0x7969b4
00000000007969ac	stur	x0, [x29, #-0x68]
00000000007969b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007969b4	ldur	x0, [x29, #-0x88]
00000000007969b8	cbz	x0, 0x7969c4
00000000007969bc	stur	x0, [x29, #-0x80]
00000000007969c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007969c4	ldur	x0, [x29, #-0xa0]
00000000007969c8	cbz	x0, 0x7969d4
00000000007969cc	stur	x0, [x29, #-0x98]
00000000007969d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007969d4	ldr	x22, [x22, #0x8]
00000000007969d8	cmp	x22, x21
00000000007969dc	b.ne	0x7967d0
00000000007969e0	b	0x7969e8
00000000007969e4	mov	w20, #0x0
00000000007969e8	mov	x0, x20
00000000007969ec	ldp	x29, x30, [sp, #0x190]
00000000007969f0	ldp	x20, x19, [sp, #0x180]
00000000007969f4	ldp	x22, x21, [sp, #0x170]
00000000007969f8	ldp	x24, x23, [sp, #0x160]
00000000007969fc	ldp	x26, x25, [sp, #0x150]
0000000000796a00	ldp	x28, x27, [sp, #0x140]
0000000000796a04	add	sp, sp, #0x1a0
0000000000796a08	ret
0000000000796a0c	mov	x19, x0
0000000000796a10	b	0x796aa0
0000000000796a14	mov	x19, x0
0000000000796a18	b	0x796ab0
0000000000796a1c	b	0x796a3c
0000000000796a20	mov	x19, x0
0000000000796a24	b	0x796a60
0000000000796a28	mov	x19, x0
0000000000796a2c	b	0x796a70
0000000000796a30	mov	x19, x0
0000000000796a34	b	0x796a80
0000000000796a38	b	0x796a3c
0000000000796a3c	mov	x19, x0
0000000000796a40	adrp	x8, 578 ; 0x9d8000
0000000000796a44	add	x8, x8, #0x580
0000000000796a48	add	x8, x8, #0x10
0000000000796a4c	str	x8, [sp, #0x88]
0000000000796a50	ldr	x0, [sp, #0xc8]
0000000000796a54	cbz	x0, 0x796a60
0000000000796a58	str	x0, [sp, #0xd0]
0000000000796a5c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796a60	ldr	x0, [sp, #0xb0]
0000000000796a64	cbz	x0, 0x796a70
0000000000796a68	str	x0, [sp, #0xb8]
0000000000796a6c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796a70	ldr	x0, [sp, #0x98]
0000000000796a74	cbz	x0, 0x796a80
0000000000796a78	str	x0, [sp, #0xa0]
0000000000796a7c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796a80	adrp	x8, 578 ; 0x9d8000
0000000000796a84	add	x8, x8, #0x580
0000000000796a88	add	x8, x8, #0x10
0000000000796a8c	stur	x8, [x29, #-0xb0]
0000000000796a90	ldur	x0, [x29, #-0x70]
0000000000796a94	cbz	x0, 0x796aa0
0000000000796a98	stur	x0, [x29, #-0x68]
0000000000796a9c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796aa0	ldur	x0, [x29, #-0x88]
0000000000796aa4	cbz	x0, 0x796ab0
0000000000796aa8	stur	x0, [x29, #-0x80]
0000000000796aac	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796ab0	ldur	x0, [x29, #-0xa0]
0000000000796ab4	cbz	x0, 0x796ac0
0000000000796ab8	stur	x0, [x29, #-0x98]
0000000000796abc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796ac0	mov	x0, x19
0000000000796ac4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Avoid::HyperedgeTreeEdge::writeEdgesToConns(Avoid::HyperedgeTreeNode*, unsigned long)`

- **符号原名**：`__ZN5Avoid17HyperedgeTreeEdge17writeEdgesToConnsEPNS_17HyperedgeTreeNodeEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：211 行

```asm
000000000078f0e4	sub	sp, sp, #0x70
000000000078f0e8	stp	x26, x25, [sp, #0x20]
000000000078f0ec	stp	x24, x23, [sp, #0x30]
000000000078f0f0	stp	x22, x21, [sp, #0x40]
000000000078f0f4	stp	x20, x19, [sp, #0x50]
000000000078f0f8	stp	x29, x30, [sp, #0x60]
000000000078f0fc	add	x29, sp, #0x60
000000000078f100	mov	x19, x2
000000000078f104	mov	x20, x0
000000000078f108	ldp	x8, x9, [x0]
000000000078f10c	cmp	x8, x1
000000000078f110	csel	x24, x1, x9, eq
000000000078f114	csel	x21, x9, x8, eq
000000000078f118	cmp	x2, #0x1
000000000078f11c	b.eq	0x78f134
000000000078f120	cbnz	x19, 0x78f3f8
000000000078f124	ldr	x8, [x20, #0x10]
000000000078f128	add	x0, x8, #0x78
000000000078f12c	bl	__ZN5Avoid7Polygon5clearEv
000000000078f130	b	0x78f3f8
000000000078f134	ldr	x8, [x20, #0x10]
000000000078f138	add	x0, x8, #0x78
000000000078f13c	bl	__ZNK5Avoid7Polygon5emptyEv
000000000078f140	cbz	w0, 0x78f238
000000000078f144	ldr	x23, [x20, #0x10]
000000000078f148	add	x25, x24, #0x20
000000000078f14c	ldr	x8, [x23, #0x90]
000000000078f150	mov	x0, x23
000000000078f154	ldr	x9, [x0, #0x98]!
000000000078f158	cmp	x8, x9
000000000078f15c	b.eq	0x78f178
000000000078f160	ldr	q0, [x25]
000000000078f164	ldr	x9, [x25, #0x10]
000000000078f168	str	x9, [x8, #0x10]
000000000078f16c	str	q0, [x8], #0x18
000000000078f170	str	x8, [x23, #0x90]
000000000078f174	b	0x78f238
000000000078f178	add	x22, x23, #0x88
000000000078f17c	mov	x9, #-0x5555555555555556
000000000078f180	movk	x9, #0xaaa, lsl #48
000000000078f184	ldr	x10, [x22]
000000000078f188	sub	x8, x8, x10
000000000078f18c	asr	x8, x8, #3
000000000078f190	mov	x10, #-0x5555555555555556
000000000078f194	movk	x10, #0xaaab
000000000078f198	mul	x26, x8, x10
000000000078f19c	add	x8, x26, #0x1
000000000078f1a0	cmp	x8, x9
000000000078f1a4	b.hi	0x78f428
000000000078f1a8	lsl	x10, x26, #1
000000000078f1ac	cmp	x10, x8
000000000078f1b0	csel	x8, x10, x8, hi
000000000078f1b4	mov	x10, #0x5555555555555555
000000000078f1b8	movk	x10, #0x555, lsl #48
000000000078f1bc	cmp	x26, x10
000000000078f1c0	csel	x1, x8, x9, lo
000000000078f1c4	cbz	x1, 0x78f1d0
000000000078f1c8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN5Avoid5PointEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000078f1cc	b	0x78f1d4
000000000078f1d0	mov	x0, #0x0
000000000078f1d4	mov	w8, #0x18
000000000078f1d8	madd	x10, x26, x8, x0
000000000078f1dc	madd	x8, x1, x8, x0
000000000078f1e0	ldr	q0, [x25]
000000000078f1e4	ldr	x9, [x25, #0x10]
000000000078f1e8	str	x9, [x10, #0x10]
000000000078f1ec	str	q0, [x10]
000000000078f1f0	add	x9, x10, #0x18
000000000078f1f4	ldp	x11, x0, [x23, #0x88]
000000000078f1f8	cmp	x0, x11
000000000078f1fc	b.eq	0x78f228
000000000078f200	ldur	q0, [x0, #-0x18]
000000000078f204	ldur	x12, [x0, #-0xa]
000000000078f208	sub	x13, x0, #0x18
000000000078f20c	stur	x12, [x10, #-0xa]
000000000078f210	stur	q0, [x10, #-0x18]
000000000078f214	sub	x10, x10, #0x18
000000000078f218	mov	x0, x13
000000000078f21c	cmp	x13, x11
000000000078f220	b.ne	0x78f200
000000000078f224	ldr	x0, [x22]
000000000078f228	stp	x10, x9, [x23, #0x88]
000000000078f22c	str	x8, [x23, #0x98]
000000000078f230	cbz	x0, 0x78f238
000000000078f234	bl	0x889280 ; symbol stub for: __ZdlPv
000000000078f238	ldr	x25, [x20, #0x10]
000000000078f23c	add	x22, x21, #0x20
000000000078f240	ldr	x8, [x25, #0x90]
000000000078f244	mov	x0, x25
000000000078f248	ldr	x9, [x0, #0x98]!
000000000078f24c	cmp	x8, x9
000000000078f250	b.eq	0x78f26c
000000000078f254	ldr	q0, [x22]
000000000078f258	ldr	x9, [x22, #0x10]
000000000078f25c	str	x9, [x8, #0x10]
000000000078f260	str	q0, [x8], #0x18
000000000078f264	str	x8, [x25, #0x90]
000000000078f268	b	0x78f32c
000000000078f26c	add	x23, x25, #0x88
000000000078f270	mov	x9, #-0x5555555555555556
000000000078f274	movk	x9, #0xaaa, lsl #48
000000000078f278	ldr	x10, [x23]
000000000078f27c	sub	x8, x8, x10
000000000078f280	asr	x8, x8, #3
000000000078f284	mov	x10, #-0x5555555555555556
000000000078f288	movk	x10, #0xaaab
000000000078f28c	mul	x26, x8, x10
000000000078f290	add	x8, x26, #0x1
000000000078f294	cmp	x8, x9
000000000078f298	b.hi	0x78f420
000000000078f29c	lsl	x10, x26, #1
000000000078f2a0	cmp	x10, x8
000000000078f2a4	csel	x8, x10, x8, hi
000000000078f2a8	mov	x10, #0x5555555555555555
000000000078f2ac	movk	x10, #0x555, lsl #48
000000000078f2b0	cmp	x26, x10
000000000078f2b4	csel	x1, x8, x9, lo
000000000078f2b8	cbz	x1, 0x78f2c4
000000000078f2bc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN5Avoid5PointEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000078f2c0	b	0x78f2c8
000000000078f2c4	mov	x0, #0x0
000000000078f2c8	mov	w8, #0x18
000000000078f2cc	madd	x10, x26, x8, x0
000000000078f2d0	madd	x8, x1, x8, x0
000000000078f2d4	ldr	q0, [x22]
000000000078f2d8	ldr	x9, [x22, #0x10]
000000000078f2dc	str	x9, [x10, #0x10]
000000000078f2e0	str	q0, [x10]
000000000078f2e4	add	x9, x10, #0x18
000000000078f2e8	ldp	x11, x0, [x25, #0x88]
000000000078f2ec	cmp	x0, x11
000000000078f2f0	b.eq	0x78f31c
000000000078f2f4	ldur	q0, [x0, #-0x18]
000000000078f2f8	ldur	x12, [x0, #-0xa]
000000000078f2fc	sub	x13, x0, #0x18
000000000078f300	stur	x12, [x10, #-0xa]
000000000078f304	stur	q0, [x10, #-0x18]
000000000078f308	sub	x10, x10, #0x18
000000000078f30c	mov	x0, x13
000000000078f310	cmp	x13, x11
000000000078f314	b.ne	0x78f2f4
000000000078f318	ldr	x0, [x23]
000000000078f31c	stp	x10, x9, [x25, #0x88]
000000000078f320	str	x8, [x25, #0x98]
000000000078f324	cbz	x0, 0x78f32c
000000000078f328	bl	0x889280 ; symbol stub for: __ZdlPv
000000000078f32c	ldr	x8, [x21, #0x10]
000000000078f330	cmp	x8, #0x2
000000000078f334	b.eq	0x78f3f8
000000000078f338	cmp	x8, #0x1
000000000078f33c	b.ne	0x78f384
000000000078f340	ldrb	w23, [x21, #0x48]
000000000078f344	ldrb	w8, [x21, #0x49]
000000000078f348	cbz	w8, 0x78f37c
000000000078f34c	ldr	x8, [x20, #0x10]
000000000078f350	ldr	x9, [x8, #0x90]
000000000078f354	sub	x9, x9, #0x18
000000000078f358	str	x9, [x8, #0x90]
000000000078f35c	add	x0, x24, #0x20
000000000078f360	mov	x1, x22
000000000078f364	bl	__ZNK5Avoid5PointeqERKS0_
000000000078f368	cbz	w0, 0x78f37c
000000000078f36c	ldr	x8, [x20, #0x10]
000000000078f370	ldr	x9, [x8, #0x90]
000000000078f374	sub	x9, x9, #0x18
000000000078f378	str	x9, [x8, #0x90]
000000000078f37c	cbnz	w23, 0x78f39c
000000000078f380	b	0x78f3f8
000000000078f384	ldr	x8, [x20, #0x10]
000000000078f388	ldr	x0, [x8, #0x110]
000000000078f38c	bl	__ZNK5Avoid7ConnEnd8junctionEv
000000000078f390	ldr	x8, [x21, #0x18]
000000000078f394	cmp	x8, x0
000000000078f398	b.eq	0x78f3f8
000000000078f39c	ldr	x8, [x20, #0x10]
000000000078f3a0	ldp	x9, x10, [x8, #0x88]
000000000078f3a4	sub	x8, x10, #0x18
000000000078f3a8	cmp	x9, x10
000000000078f3ac	ccmp	x8, x9, #0x0, ne
000000000078f3b0	b.ls	0x78f3f8
000000000078f3b4	add	x9, x9, #0x18
000000000078f3b8	ldur	q0, [x9, #-0x18]
000000000078f3bc	str	q0, [sp]
000000000078f3c0	ldur	x10, [x9, #-0x8]
000000000078f3c4	str	x10, [sp, #0x10]
000000000078f3c8	ldur	x10, [x8, #0xe]
000000000078f3cc	ldr	q1, [x8]
000000000078f3d0	stur	q1, [x9, #-0x18]
000000000078f3d4	stur	x10, [x9, #-0xa]
000000000078f3d8	str	q0, [x8]
000000000078f3dc	ldur	x10, [sp, #0xe]
000000000078f3e0	stur	x10, [x8, #0xe]
000000000078f3e4	sub	x8, x8, #0x18
000000000078f3e8	add	x10, x9, #0x18
000000000078f3ec	cmp	x9, x8
000000000078f3f0	mov	x9, x10
000000000078f3f4	b.lo	0x78f3b8
000000000078f3f8	mov	x0, x21
000000000078f3fc	mov	x1, x20
000000000078f400	mov	x2, x19
000000000078f404	ldp	x29, x30, [sp, #0x60]
000000000078f408	ldp	x20, x19, [sp, #0x50]
000000000078f40c	ldp	x22, x21, [sp, #0x40]
000000000078f410	ldp	x24, x23, [sp, #0x30]
000000000078f414	ldp	x26, x25, [sp, #0x20]
000000000078f418	add	sp, sp, #0x70
000000000078f41c	b	__ZN5Avoid17HyperedgeTreeNode17writeEdgesToConnsEPNS_17HyperedgeTreeEdgeEm
000000000078f420	mov	x0, x23
000000000078f424	bl	__ZNKSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000078f428	mov	x0, x22
000000000078f42c	bl	__ZNKSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `Avoid::Router::existsOrthogonalTouchingPaths()`

- **符号原名**：`__ZN5Avoid6Router29existsOrthogonalTouchingPathsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：210 行

```asm
0000000000796418	sub	sp, sp, #0x1a0
000000000079641c	stp	x28, x27, [sp, #0x140]
0000000000796420	stp	x26, x25, [sp, #0x150]
0000000000796424	stp	x24, x23, [sp, #0x160]
0000000000796428	stp	x22, x21, [sp, #0x170]
000000000079642c	stp	x20, x19, [sp, #0x180]
0000000000796430	stp	x29, x30, [sp, #0x190]
0000000000796434	add	x29, sp, #0x190
0000000000796438	add	x27, x0, #0x20
000000000079643c	ldr	x28, [x0, #0x28]
0000000000796440	cmp	x28, x27
0000000000796444	b.eq	0x796670
0000000000796448	sub	x8, x29, #0xb0
000000000079644c	add	x10, x8, #0x10
0000000000796450	add	x9, x8, #0x28
0000000000796454	stp	x9, x10, [sp, #0x18]
0000000000796458	add	x8, x8, #0x40
000000000079645c	str	x8, [sp, #0x8]
0000000000796460	add	x8, sp, #0x88
0000000000796464	add	x22, x8, #0x10
0000000000796468	add	x23, x8, #0x28
000000000079646c	add	x24, x8, #0x40
0000000000796470	adrp	x19, 578 ; 0x9d8000
0000000000796474	add	x19, x19, #0x580
0000000000796478	add	x8, x19, #0x10
000000000079647c	str	x8, [sp, #0x10]
0000000000796480	ldr	x0, [x28, #0x10]
0000000000796484	bl	__ZN5Avoid7ConnRef12displayRouteEv
0000000000796488	mov	x25, x0
000000000079648c	ldr	x8, [sp, #0x10]
0000000000796490	stur	x8, [x29, #-0xb0]
0000000000796494	ldr	w8, [x0, #0x8]
0000000000796498	stur	w8, [x29, #-0xa8]
000000000079649c	ldr	x0, [sp, #0x20]
00000000007964a0	stp	xzr, xzr, [x0, #0x8]
00000000007964a4	str	xzr, [x0]
00000000007964a8	ldp	x1, x2, [x25, #0x10]
00000000007964ac	sub	x8, x2, x1
00000000007964b0	asr	x8, x8, #3
00000000007964b4	mov	x9, #-0x5555555555555556
00000000007964b8	movk	x9, #0xaaab
00000000007964bc	mul	x3, x8, x9
00000000007964c0	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000007964c4	ldr	x0, [sp, #0x18]
00000000007964c8	stp	xzr, xzr, [x0, #0x8]
00000000007964cc	str	xzr, [x0]
00000000007964d0	ldp	x1, x2, [x25, #0x28]
00000000007964d4	sub	x3, x2, x1
00000000007964d8	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE16__init_with_sizeB8ue170006IPcS5_EEvT_T0_m
00000000007964dc	ldr	x0, [sp, #0x8]
00000000007964e0	stp	xzr, xzr, [x0, #0x8]
00000000007964e4	str	xzr, [x0]
00000000007964e8	ldp	x1, x2, [x25, #0x40]
00000000007964ec	sub	x8, x2, x1
00000000007964f0	asr	x3, x8, #5
00000000007964f4	bl	__ZNSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
00000000007964f8	ldr	x21, [x28, #0x8]
00000000007964fc	cmp	x21, x27
0000000000796500	b.eq	0x79662c
0000000000796504	ldr	x0, [x21, #0x10]
0000000000796508	bl	__ZN5Avoid7ConnRef12displayRouteEv
000000000079650c	mov	x25, x0
0000000000796510	add	x8, x19, #0x10
0000000000796514	str	x8, [sp, #0x88]
0000000000796518	ldr	w8, [x0, #0x8]
000000000079651c	str	w8, [sp, #0x90]
0000000000796520	stp	xzr, xzr, [x22, #0x8]
0000000000796524	str	xzr, [x22]
0000000000796528	ldp	x1, x2, [x0, #0x10]
000000000079652c	sub	x8, x2, x1
0000000000796530	asr	x8, x8, #3
0000000000796534	mov	x9, #-0x5555555555555556
0000000000796538	movk	x9, #0xaaab
000000000079653c	mul	x3, x8, x9
0000000000796540	mov	x0, x22
0000000000796544	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000796548	stp	xzr, xzr, [x23, #0x8]
000000000079654c	str	xzr, [x23]
0000000000796550	ldp	x1, x2, [x25, #0x28]
0000000000796554	sub	x3, x2, x1
0000000000796558	mov	x0, x23
000000000079655c	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE16__init_with_sizeB8ue170006IPcS5_EEvT_T0_m
0000000000796560	stp	xzr, xzr, [x24, #0x8]
0000000000796564	str	xzr, [x24]
0000000000796568	ldp	x1, x2, [x25, #0x40]
000000000079656c	sub	x8, x2, x1
0000000000796570	asr	x3, x8, #5
0000000000796574	mov	x0, x24
0000000000796578	bl	__ZNSt3__16vectorINS_4pairImN5Avoid5PointEEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
000000000079657c	ldr	x4, [x28, #0x10]
0000000000796580	ldr	x5, [x21, #0x10]
0000000000796584	add	x0, sp, #0x28
0000000000796588	sub	x1, x29, #0xb0
000000000079658c	add	x3, sp, #0x88
0000000000796590	mov	w2, #0x1
0000000000796594	bl	__ZN5Avoid18ConnectorCrossingsC1ERNS_7PolygonEbS2_PNS_7ConnRefES4_
0000000000796598	mov	w8, #0x1
000000000079659c	strb	w8, [sp, #0x40]
00000000007965a0	mov	w25, #0x1
00000000007965a4	mov	x20, x25
00000000007965a8	add	x0, sp, #0x88
00000000007965ac	bl	__ZNK5Avoid7Polygon4sizeEv
00000000007965b0	mov	x26, x0
00000000007965b4	cmp	x20, x0
00000000007965b8	b.hs	0x7965e4
00000000007965bc	add	x0, sp, #0x88
00000000007965c0	bl	__ZNK5Avoid7Polygon4sizeEv
00000000007965c4	add	x25, x20, #0x1
00000000007965c8	cmp	x25, x0
00000000007965cc	cset	w2, eq
00000000007965d0	add	x0, sp, #0x28
00000000007965d4	mov	x1, x20
00000000007965d8	bl	__ZN5Avoid18ConnectorCrossings15countForSegmentEmb
00000000007965dc	ldrb	w8, [sp, #0x5c]
00000000007965e0	tbz	w8, #0x0, 0x7965a4
00000000007965e4	add	x8, x19, #0x10
00000000007965e8	str	x8, [sp, #0x88]
00000000007965ec	ldr	x0, [sp, #0xc8]
00000000007965f0	cbz	x0, 0x7965fc
00000000007965f4	str	x0, [sp, #0xd0]
00000000007965f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007965fc	ldr	x0, [sp, #0xb0]
0000000000796600	cbz	x0, 0x79660c
0000000000796604	str	x0, [sp, #0xb8]
0000000000796608	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079660c	ldr	x0, [sp, #0x98]
0000000000796610	cbz	x0, 0x79661c
0000000000796614	str	x0, [sp, #0xa0]
0000000000796618	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079661c	cmp	x20, x26
0000000000796620	b.lo	0x796678
0000000000796624	ldr	x21, [x21, #0x8]
0000000000796628	b	0x7964fc
000000000079662c	add	x8, x19, #0x10
0000000000796630	stur	x8, [x29, #-0xb0]
0000000000796634	ldur	x0, [x29, #-0x70]
0000000000796638	cbz	x0, 0x796644
000000000079663c	stur	x0, [x29, #-0x68]
0000000000796640	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796644	ldur	x0, [x29, #-0x88]
0000000000796648	cbz	x0, 0x796654
000000000079664c	stur	x0, [x29, #-0x80]
0000000000796650	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796654	ldur	x0, [x29, #-0xa0]
0000000000796658	cbz	x0, 0x796664
000000000079665c	stur	x0, [x29, #-0x98]
0000000000796660	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796664	ldr	x28, [x28, #0x8]
0000000000796668	cmp	x28, x27
000000000079666c	b.ne	0x796480
0000000000796670	mov	w0, #0x0
0000000000796674	b	0x7966b4
0000000000796678	add	x8, x19, #0x10
000000000079667c	stur	x8, [x29, #-0xb0]
0000000000796680	ldur	x0, [x29, #-0x70]
0000000000796684	cbz	x0, 0x796690
0000000000796688	stur	x0, [x29, #-0x68]
000000000079668c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796690	ldur	x0, [x29, #-0x88]
0000000000796694	cbz	x0, 0x7966a0
0000000000796698	stur	x0, [x29, #-0x80]
000000000079669c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007966a0	ldur	x0, [x29, #-0xa0]
00000000007966a4	cbz	x0, 0x7966b0
00000000007966a8	stur	x0, [x29, #-0x98]
00000000007966ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007966b0	mov	w0, #0x1
00000000007966b4	ldp	x29, x30, [sp, #0x190]
00000000007966b8	ldp	x20, x19, [sp, #0x180]
00000000007966bc	ldp	x22, x21, [sp, #0x170]
00000000007966c0	ldp	x24, x23, [sp, #0x160]
00000000007966c4	ldp	x26, x25, [sp, #0x150]
00000000007966c8	ldp	x28, x27, [sp, #0x140]
00000000007966cc	add	sp, sp, #0x1a0
00000000007966d0	ret
00000000007966d4	mov	x19, x0
00000000007966d8	ldur	x0, [x29, #-0x88]
00000000007966dc	cbz	x0, 0x7966f0
00000000007966e0	stur	x0, [x29, #-0x80]
00000000007966e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007966e8	b	0x7966f0
00000000007966ec	mov	x19, x0
00000000007966f0	ldur	x0, [x29, #-0xa0]
00000000007966f4	cbz	x0, 0x796758
00000000007966f8	stur	x0, [x29, #-0x98]
00000000007966fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796700	b	0x796758
0000000000796704	b	0x796744
0000000000796708	mov	x19, x0
000000000079670c	ldr	x0, [sp, #0xb0]
0000000000796710	cbz	x0, 0x796724
0000000000796714	str	x0, [sp, #0xb8]
0000000000796718	bl	0x889280 ; symbol stub for: __ZdlPv
000000000079671c	b	0x796724
0000000000796720	mov	x19, x0
0000000000796724	ldr	x0, [sp, #0x98]
0000000000796728	cbz	x0, 0x796750
000000000079672c	str	x0, [sp, #0xa0]
0000000000796730	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000796734	b	0x796750
0000000000796738	mov	x19, x0
000000000079673c	b	0x796750
0000000000796740	b	0x796744
0000000000796744	mov	x19, x0
0000000000796748	add	x0, sp, #0x88
000000000079674c	bl	__ZN5Avoid7PolygonD1Ev
0000000000796750	sub	x0, x29, #0xb0
0000000000796754	bl	__ZN5Avoid7PolygonD1Ev
0000000000796758	mov	x0, x19
000000000079675c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Avoid::ConnRef::generateStandardPath(std::__1::vector<Avoid::Point, std::__1::allocator<Avoid::Point>>&, std::__1::vector<Avoid::VertInf*, std::__1::allocator<Avoid::VertInf*>>&)`

- **符号原名**：`__ZN5Avoid7ConnRef20generateStandardPathERNSt3__16vectorINS_5PointENS1_9allocatorIS3_EEEERNS2_IPNS_7VertInfENS4_IS9_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：203 行

```asm
000000000079d7d4	sub	sp, sp, #0x70
000000000079d7d8	stp	x28, x27, [sp, #0x10]
000000000079d7dc	stp	x26, x25, [sp, #0x20]
000000000079d7e0	stp	x24, x23, [sp, #0x30]
000000000079d7e4	stp	x22, x21, [sp, #0x40]
000000000079d7e8	stp	x20, x19, [sp, #0x50]
000000000079d7ec	stp	x29, x30, [sp, #0x60]
000000000079d7f0	add	x29, sp, #0x60
000000000079d7f4	mov	x21, x2
000000000079d7f8	mov	x19, x1
000000000079d7fc	mov	x20, x0
000000000079d800	ldr	x26, [x0, #0xe8]
000000000079d804	add	x22, x0, #0x20
000000000079d808	ldr	x8, [x0]
000000000079d80c	ldrb	w8, [x8, #0x110]
000000000079d810	cbz	w8, 0x79d894
000000000079d814	ldr	x8, [x22]
000000000079d818	ldr	x8, [x8, #0x20]
000000000079d81c	mov	x0, x22
000000000079d820	blr	x8
000000000079d824	cmp	x0, #0x3
000000000079d828	b.lo	0x79d894
000000000079d82c	ldr	x8, [x20, #0xe0]
000000000079d830	add	x0, x8, #0x10
000000000079d834	ldr	x1, [x20, #0x30]
000000000079d838	bl	__ZNK5Avoid5PointeqERKS0_
000000000079d83c	cbz	w0, 0x79d894
000000000079d840	ldr	x8, [x20, #0x20]
000000000079d844	ldr	x8, [x8, #0x20]
000000000079d848	mov	x0, x22
000000000079d84c	blr	x8
000000000079d850	sub	x23, x0, #0x2
000000000079d854	ldr	x8, [x20, #0x20]
000000000079d858	ldr	x8, [x8, #0x30]
000000000079d85c	mov	x0, x22
000000000079d860	mov	x1, x23
000000000079d864	blr	x8
000000000079d868	ldr	w1, [x0, #0x10]
000000000079d86c	ldrh	w2, [x0, #0x14]
000000000079d870	add	x0, sp, #0x8
000000000079d874	mov	w3, #0x0
000000000079d878	bl	__ZN5Avoid6VertIDC1Ejtt
000000000079d87c	ldr	x8, [x20]
000000000079d880	add	x0, x8, #0xc8
000000000079d884	add	x1, sp, #0x8
000000000079d888	bl	__ZN5Avoid11VertInfList13getVertexByIDERKNS_6VertIDE
000000000079d88c	str	x0, [x20, #0xf0]
000000000079d890	b	0x79d898
000000000079d894	mov	x23, #0x0
000000000079d898	adrp	x8, 464 ; 0x96d000
000000000079d89c	add	x8, x8, #0x77e
000000000079d8a0	ldrh	w27, [x8]
000000000079d8a4	add	x0, sp, #0x8
000000000079d8a8	bl	__ZN5Avoid9AStarPathC1Ev
000000000079d8ac	ldp	x2, x3, [x20, #0xe0]
000000000079d8b0	ldr	x4, [x20, #0xf0]
000000000079d8b4	add	x0, sp, #0x8
000000000079d8b8	mov	x1, x20
000000000079d8bc	bl	__ZN5Avoid9AStarPath6searchEPNS_7ConnRefEPNS_7VertInfES4_S4_
000000000079d8c0	ldp	x1, x0, [x20, #0xe0]
000000000079d8c4	bl	__ZNK5Avoid7VertInf15pathLeadsBackToEPKS0_
000000000079d8c8	mov	x24, x0
000000000079d8cc	cmp	w0, #0x1
000000000079d8d0	b.hi	0x79d91c
000000000079d8d4	cbz	x23, 0x79d9d8
000000000079d8d8	sub	x23, x23, #0x1
000000000079d8dc	ldr	x8, [x22]
000000000079d8e0	ldr	x8, [x8, #0x30]
000000000079d8e4	mov	x0, x22
000000000079d8e8	mov	x1, x23
000000000079d8ec	blr	x8
000000000079d8f0	cmp	x23, #0x0
000000000079d8f4	csel	w3, w27, wzr, eq
000000000079d8f8	ldr	w1, [x0, #0x10]
000000000079d8fc	ldrh	w2, [x0, #0x14]
000000000079d900	mov	x0, sp
000000000079d904	bl	__ZN5Avoid6VertIDC1Ejtt
000000000079d908	ldr	x8, [x20]
000000000079d90c	add	x0, x8, #0xc8
000000000079d910	mov	x1, sp
000000000079d914	bl	__ZN5Avoid11VertInfList13getVertexByIDERKNS_6VertIDE
000000000079d918	b	0x79d9b8
000000000079d91c	ldr	x8, [x20]
000000000079d920	ldrb	w8, [x8, #0x110]
000000000079d924	cbz	w8, 0x79d9cc
000000000079d928	ldr	x8, [x20, #0xf0]
000000000079d92c	ldr	x8, [x8, #0xa8]
000000000079d930	cmp	x26, x8
000000000079d934	b.eq	0x79d9cc
000000000079d938	mov	x25, #0x0
000000000079d93c	mov	x8, x26
000000000079d940	mov	x2, x25
000000000079d944	mov	x25, x8
000000000079d948	ldr	x0, [x8, #0xa8]
000000000079d94c	mov	x1, x8
000000000079d950	bl	__ZN5Avoid17validateBendPointEPNS_7VertInfES1_S1_
000000000079d954	tbz	w0, #0x0, 0x79d970
000000000079d958	ldr	x8, [x25, #0xa8]
000000000079d95c	ldr	x9, [x20, #0xf0]
000000000079d960	ldr	x9, [x9, #0xa8]
000000000079d964	cmp	x8, x9
000000000079d968	b.ne	0x79d940
000000000079d96c	b	0x79d9bc
000000000079d970	cbz	x23, 0x79d9d8
000000000079d974	sub	x23, x23, #0x1
000000000079d978	ldr	x8, [x22]
000000000079d97c	ldr	x8, [x8, #0x30]
000000000079d980	mov	x0, x22
000000000079d984	mov	x1, x23
000000000079d988	blr	x8
000000000079d98c	cmp	x23, #0x0
000000000079d990	csel	w3, w27, wzr, eq
000000000079d994	ldr	w1, [x0, #0x10]
000000000079d998	ldrh	w2, [x0, #0x14]
000000000079d99c	mov	x0, sp
000000000079d9a0	bl	__ZN5Avoid6VertIDC1Ejtt
000000000079d9a4	ldr	x8, [x20]
000000000079d9a8	add	x0, x8, #0xc8
000000000079d9ac	mov	x1, sp
000000000079d9b0	bl	__ZN5Avoid11VertInfList13getVertexByIDERKNS_6VertIDE
000000000079d9b4	mov	w24, #0x0
000000000079d9b8	str	x0, [x20, #0xf0]
000000000079d9bc	add	x0, sp, #0x8
000000000079d9c0	bl	__ZN5Avoid9AStarPathD1Ev
000000000079d9c4	cbz	w24, 0x79d8a4
000000000079d9c8	b	0x79d9e0
000000000079d9cc	add	x0, sp, #0x8
000000000079d9d0	bl	__ZN5Avoid9AStarPathD1Ev
000000000079d9d4	b	0x79da00
000000000079d9d8	add	x0, sp, #0x8
000000000079d9dc	bl	__ZN5Avoid9AStarPathD1Ev
000000000079d9e0	cmp	w24, #0x1
000000000079d9e4	b.hi	0x79da00
000000000079d9e8	ldrb	w8, [x20, #0x18]
000000000079d9ec	orr	w8, w8, #0x1
000000000079d9f0	strb	w8, [x20, #0x18]
000000000079d9f4	ldr	x8, [x20, #0xe0]
000000000079d9f8	str	x8, [x26, #0xa8]
000000000079d9fc	mov	w24, #0x2
000000000079da00	mov	w22, w24
000000000079da04	mov	x0, x19
000000000079da08	mov	x1, x22
000000000079da0c	bl	__ZNSt3__16vectorIN5Avoid5PointENS_9allocatorIS2_EEE6resizeEm
000000000079da10	mov	x0, x21
000000000079da14	mov	x1, x22
000000000079da18	bl	__ZNSt3__16vectorIPN5Avoid7VertInfENS_9allocatorIS3_EEE6resizeEm
000000000079da1c	ldr	x8, [x20, #0xe0]
000000000079da20	cmp	x26, x8
000000000079da24	b.eq	0x79da80
000000000079da28	ldr	x9, [x19]
000000000079da2c	sub	w8, w24, #0x1
000000000079da30	ubfiz	x10, x8, #1, #32
000000000079da34	add	x10, x10, w8, uxtw
000000000079da38	add	x9, x9, x10, lsl #3
000000000079da3c	ldr	q0, [x26, #0x10]
000000000079da40	ldur	x11, [x26, #0x1e]
000000000079da44	stur	x11, [x9, #0xe]
000000000079da48	str	q0, [x9]
000000000079da4c	ldr	x9, [x21]
000000000079da50	str	x26, [x9, w8, uxtw #3]
000000000079da54	ldr	w11, [x26, #0x8]
000000000079da58	ldr	x9, [x19]
000000000079da5c	add	x10, x9, x10, lsl #3
000000000079da60	str	w11, [x10, #0x10]
000000000079da64	ldrh	w11, [x26, #0xc]
000000000079da68	strh	w11, [x10, #0x14]
000000000079da6c	ldr	x26, [x26, #0xa8]
000000000079da70	ldr	x10, [x20, #0xe0]
000000000079da74	sub	w8, w8, #0x1
000000000079da78	cmp	x26, x10
000000000079da7c	b.ne	0x79da30
000000000079da80	ldr	x8, [x21]
000000000079da84	str	x26, [x8]
000000000079da88	ldr	x8, [x20, #0xe0]
000000000079da8c	ldr	x9, [x19]
000000000079da90	ldr	q0, [x8, #0x10]
000000000079da94	ldur	x8, [x8, #0x1e]
000000000079da98	stur	x8, [x9, #0xe]
000000000079da9c	str	q0, [x9]
000000000079daa0	ldr	x8, [x20, #0xe0]
000000000079daa4	ldr	w9, [x8, #0x8]
000000000079daa8	ldr	x10, [x19]
000000000079daac	str	w9, [x10, #0x10]
000000000079dab0	ldrh	w8, [x8, #0xc]
000000000079dab4	strh	w8, [x10, #0x14]
000000000079dab8	ldp	x29, x30, [sp, #0x60]
000000000079dabc	ldp	x20, x19, [sp, #0x50]
000000000079dac0	ldp	x22, x21, [sp, #0x40]
000000000079dac4	ldp	x24, x23, [sp, #0x30]
000000000079dac8	ldp	x26, x25, [sp, #0x20]
000000000079dacc	ldp	x28, x27, [sp, #0x10]
000000000079dad0	add	sp, sp, #0x70
000000000079dad4	ret
000000000079dad8	b	0x79daec
000000000079dadc	b	0x79daec
000000000079dae0	b	0x79daec
000000000079dae4	b	0x79daec
000000000079dae8	b	0x79daec
000000000079daec	mov	x19, x0
000000000079daf0	add	x0, sp, #0x8
000000000079daf4	bl	__ZN5Avoid9AStarPathD1Ev
000000000079daf8	mov	x0, x19
000000000079dafc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

