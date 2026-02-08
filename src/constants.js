export const RULES = [
  {
    id: "independent-location",
    title: "Location Changes Do Not Affect Establishment",
    body: "The establishment date stays the same even if the institute changes its location.",
    example:
      "If a school established in 1998 moved campuses in 2012, the establishment year remains 1998.",
  },
  {
    id: "schools-high-school-start",
    title: "Schools Use First Year of High School (10+2)",
    body: "For schools, use the year the school first started offering high school or secondary classes (10+2).",
    example:
      "If primary grades started in 2005 and high school began in 2013, use 2013.",
  },
  {
    id: "establishment-vs-opening",
    title: "Choose Establishment Over Opening Date",
    body: "If both Date of Establishment and Date of Opening are present, use the Date of Establishment.",
    example: "Opening date 2001, establishment date 1999. Use 1999.",
  },
  {
    id: "merger",
    title: "Merger Year Becomes Establishment Year",
    body: "If a school is formed by merging two schools, the establishment year is the year of the merger.",
    example: "Two schools merged in 2010. Use 2010.",
  },
  {
    id: "status-change",
    title: "Status Change Does Not Redefine Establishment",
    body: "If a school later becomes government-aided, autonomous, or government, keep the original establishment year.",
    example: "Established in 1987, became government-aided in 2005. Use 1987.",
  },
  {
    id: "fallback",
    title: "Fallback When High School Date Is Missing",
    body: "If the high school establishment date is missing, use the overall school establishment date.",
    example:
      "High school start year unknown, school established in 1995. Use 1995.",
  },
];

export const DECISIONS = {
  merger: {
    title: "Merger Rule",
    win: "Use the merger year as the establishment year.",
  },
  establishmentOverOpening: {
    title: "Establishment vs Opening",
    win: "Use the Date of Establishment (ignore the Opening date).",
  },
  highSchoolStart: {
    title: "High School Start",
    win: "Use the year high school (10+2) started.",
  },
  fallbackSchoolEst: {
    title: "Fallback",
    win: "Use the school establishment year because the high school date is missing.",
  },
  locationChange: {
    title: "Location Change",
    win: "Ignore location changes; keep the same establishment year.",
  },
  statusChange: {
    title: "Status Change",
    win: "Ignore later government or autonomous status changes.",
  },
};
