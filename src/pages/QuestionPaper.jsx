import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Search,
  Download,
  Eye,
  FileText,
  Filter,
  X,
  ExternalLink,
  GraduationCap,
  Layers,
  Code,
  Cpu,
  Radio,
  Zap,
  Settings,
  Building2,
  FolderArchive,
  Globe,
  Sparkles
} from "lucide-react";
import InnerHero from "../components/InnerHero";
import { questionPapersData, departmentsList } from "../data/questionPapersData";

const iconMap = {
  Layers: Layers,
  Code: Code,
  Cpu: Cpu,
  Radio: Radio,
  Zap: Zap,
  Settings: Settings,
  Building2: Building2,
  BookOpen: BookOpen,
  Globe: Globe,
  GraduationCap: GraduationCap,
  FolderArchive: FolderArchive,
};

const departmentResources = [
  { label: "Basic Science & Humanities", to: "/programme/bsh/student-resources" },
  { label: "Civil Engineering", to: "/programme/civil/student-resources" },
  { label: "Computer Science & Engineering", to: "/programme/cse/student-resources" },
  { label: "Computer Science & Engg (AI & ML)", to: "/programme/cse-aiml/student-resources" },
  { label: "Computer Science & Engg (Data Science)", to: "/programme/cse-aids/student-resources" },
  { label: "Electrical & Electronics Engineering", to: "/programme/eee/student-resources" },
  { label: "Electronics & Communication Engineering", to: "/programme/ece/student-resources" },
  { label: "Mechanical Engineering", to: "/programme/me/student-resources" },
];

const QuestionPaper = () => {
  const [selectedDept, setSelectedDept] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedScheme, setSelectedScheme] = useState("all");
  const [selectedSemester, setSelectedSemester] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activePdfModal, setActivePdfModal] = useState(null);

  // Extract unique schemes and semesters for filter dropdowns
  const availableSchemes = useMemo(() => {
    const set = new Set(questionPapersData.map((item) => item.scheme).filter(Boolean));
    return Array.from(set).sort();
  }, []);

  const availableSemesters = useMemo(() => {
    const order = [
      "1st Semester",
      "2nd Semester",
      "1st Year (1st & 2nd Sem)",
      "3rd Semester",
      "4th Semester",
      "4th & 5th Semester",
      "5th Semester",
      "5th & 6th Semester",
      "5th, 6th & 7th Semester",
      "6th Semester",
      "6th & 7th Semester",
      "7th Semester",
      "8th Semester",
      "All Semesters Bundle",
      "Postgraduate",
      "General",
    ];
    const present = new Set(questionPapersData.map((item) => item.semester).filter(Boolean));
    return order.filter((sem) => present.has(sem));
  }, []);

  // Department counts
  const deptCounts = useMemo(() => {
    const counts = { all: questionPapersData.length };
    questionPapersData.forEach((item) => {
      counts[item.departmentId] = (counts[item.departmentId] || 0) + 1;
    });
    return counts;
  }, []);

  // Filtered records
  const filteredPapers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return questionPapersData.filter((item) => {
      // Dept filter
      if (selectedDept !== "all" && item.departmentId !== selectedDept) {
        return false;
      }
      // Scheme filter
      if (selectedScheme !== "all" && item.scheme !== selectedScheme) {
        return false;
      }
      // Semester filter
      if (selectedSemester !== "all" && item.semester !== selectedSemester) {
        return false;
      }
      // Category filter
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      // Search query
      if (q) {
        const matchTitle = item.title?.toLowerCase().includes(q);
        const matchCode = item.courseCode?.toLowerCase().includes(q);
        const matchDept = item.departmentName?.toLowerCase().includes(q);
        const matchSem = item.semester?.toLowerCase().includes(q);
        const matchSession = item.session?.toLowerCase().includes(q);
        const matchScheme = item.scheme?.toLowerCase().includes(q);
        if (!matchTitle && !matchCode && !matchDept && !matchSem && !matchSession && !matchScheme) {
          return false;
        }
      }
      return true;
    });
  }, [selectedDept, selectedScheme, selectedSemester, selectedCategory, searchQuery]);

  // Group papers by Department and then by Course/Semester
  const groupedPapers = useMemo(() => {
    const groups = {};
    filteredPapers.forEach((paper) => {
      const dId = paper.departmentId;
      const dName = paper.departmentName;
      if (!groups[dId]) {
        groups[dId] = {
          departmentId: dId,
          departmentName: dName,
          semesters: {},
        };
      }
      const sem = paper.semester || "General";
      if (!groups[dId].semesters[sem]) {
        groups[dId].semesters[sem] = [];
      }
      groups[dId].semesters[sem].push(paper);
    });
    return Object.values(groups);
  }, [filteredPapers]);

  const resetFilters = () => {
    setSelectedDept("all");
    setSearchQuery("");
    setSelectedScheme("all");
    setSelectedSemester("all");
    setSelectedCategory("all");
  };

  const hasActiveFilters =
    selectedDept !== "all" ||
    searchQuery !== "" ||
    selectedScheme !== "all" ||
    selectedSemester !== "all" ||
    selectedCategory !== "all";

  return (
    <main className="bg-[#fcfaf8] min-h-screen text-[#1a1a1a]">
      {/* Hero Section */}
      <InnerHero
        title="University Question Papers"
        image="/Library/hero.jpg"
        breadcrumbs={[
          { label: "Library", to: "/library" },
          { label: "Question Papers" },
        ]}
      />

      {/* Main Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-14">
        {/* Navigation & Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <Link
            to="/library"
            className="inline-flex items-center gap-2 text-sm text-brand font-semibold hover:underline"
          >
            <ArrowLeft size={16} />
            Back to Library
          </Link>

          <div className="flex items-center gap-2 text-xs font-medium text-stone-500">
            <span>Repository Status:</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {questionPapersData.length} Papers Active
            </span>
          </div>
        </div>

        {/* Section Title & Intro */}
        <div className="bg-white border border-brand/15 rounded-2xl p-6 md:p-8 shadow-sm mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-brand/5 to-transparent rounded-bl-full pointer-events-none" />
          
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.2em] text-brand font-semibold font-sans-ui flex items-center gap-1.5">
              <Sparkles size={14} className="text-brand" />
              CENTRAL LIBRARY & STUDENT ACADEMIC ARCHIVE
            </span>
            <h1
              className="text-3xl md:text-4xl text-brand font-bold mt-2 leading-tight"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              VTU Question Papers Repository
            </h1>
            <p className="text-stone-600 text-sm md:text-base leading-relaxed mt-3">
              Explore past VTU semester examination papers, backlog question papers, and comprehensive model bundles categorized department-wise and course-wise. Filter by course code, scheme, semester, or academic session.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mt-6 pt-6 border-t border-stone-100">
            <div className="p-3 bg-[#faf7f4] rounded-xl border border-stone-200/60">
              <div className="text-2xl font-bold text-brand">{questionPapersData.length}</div>
              <div className="text-xs text-stone-500 font-medium mt-0.5">Total Question Papers</div>
            </div>
            <div className="p-3 bg-[#faf7f4] rounded-xl border border-stone-200/60">
              <div className="text-2xl font-bold text-brand">{departmentsList.length - 1}</div>
              <div className="text-xs text-stone-500 font-medium mt-0.5">Engineering Branches</div>
            </div>
            <div className="p-3 bg-[#faf7f4] rounded-xl border border-stone-200/60">
              <div className="text-2xl font-bold text-brand">2021 & 2022</div>
              <div className="text-xs text-stone-500 font-medium mt-0.5">VTU Schemes & CBCS</div>
            </div>
          </div>
        </div>

        {/* Department Selection Tabs */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs uppercase tracking-wider font-semibold text-stone-700">
              Filter by Department / Stream
            </label>
            <span className="text-xs text-stone-500 font-medium">
              Showing {filteredPapers.length} of {questionPapersData.length} papers
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-stone-300">
            {departmentsList.map((dept) => {
              const IconComp = iconMap[dept.icon] || BookOpen;
              const isSelected = selectedDept === dept.id;
              const count = deptCounts[dept.id] || 0;

              return (
                <button
                  key={dept.id}
                  type="button"
                  onClick={() => setSelectedDept(dept.id)}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all duration-150 shrink-0 border ${
                    isSelected
                      ? "bg-brand text-white border-brand shadow-sm font-semibold"
                      : "bg-white text-stone-700 border-stone-200 hover:border-brand/40 hover:bg-stone-50"
                  }`}
                >
                  <IconComp size={15} className={isSelected ? "text-white" : "text-brand"} />
                  <span>{dept.short}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-stone-100 text-stone-600"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search & Filter Controls Bar */}
        <div className="bg-white border border-stone-200 rounded-2xl p-4 md:p-5 shadow-sm mb-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Course Code (e.g. 21CS52, BCS301, BAD402, BME501) or Subject..."
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-0.5"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Scheme Filter */}
            <div className="md:col-span-2">
              <select
                value={selectedScheme}
                onChange={(e) => setSelectedScheme(e.target.value)}
                className="w-full py-2.5 px-3 text-xs md:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand font-medium text-stone-700"
              >
                <option value="all">All Schemes</option>
                {availableSchemes.map((sc) => (
                  <option key={sc} value={sc}>
                    {sc}
                  </option>
                ))}
              </select>
            </div>

            {/* Semester Filter */}
            <div className="md:col-span-2">
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="w-full py-2.5 px-3 text-xs md:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand font-medium text-stone-700"
              >
                <option value="all">All Semesters</option>
                {availableSemesters.map((sem) => (
                  <option key={sem} value={sem}>
                    {sem}
                  </option>
                ))}
              </select>
            </div>

            {/* Category / Bundle Filter */}
            <div className="md:col-span-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full py-2.5 px-3 text-xs md:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand font-medium text-stone-700"
              >
                <option value="all">All Types</option>
                <option value="Course Question Paper">Subject Papers</option>
                <option value="Exam Question Paper Set">Exam Bundles</option>
                <option value="PG Question Paper">PG / M.Tech Papers</option>
              </select>
            </div>

            {/* Reset Filters / View Mode Toggle */}
            <div className="md:col-span-1 flex items-center justify-end">
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  title="Reset all filters"
                  className="p-2.5 rounded-xl bg-stone-100 text-stone-600 hover:bg-stone-200 transition text-xs font-semibold flex items-center gap-1 w-full justify-center"
                >
                  <X size={15} />
                  <span className="md:hidden">Reset</span>
                </button>
              ) : (
                <div className="text-xs text-stone-400 font-medium text-center w-full">
                  <Filter size={16} className="mx-auto" />
                </div>
              )}
            </div>
          </div>

          {/* Active Filter Badges */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 mt-3 pt-3 border-t border-stone-100 text-xs">
              <span className="text-stone-500 font-medium">Active filters:</span>
              {selectedDept !== "all" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand/10 text-brand font-semibold">
                  Dept: {departmentsList.find((d) => d.id === selectedDept)?.name}
                  <button onClick={() => setSelectedDept("all")}>
                    <X size={12} />
                  </button>
                </span>
              )}
              {selectedScheme !== "all" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 text-stone-700 font-medium">
                  Scheme: {selectedScheme}
                  <button onClick={() => setSelectedScheme("all")}>
                    <X size={12} />
                  </button>
                </span>
              )}
              {selectedSemester !== "all" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 text-stone-700 font-medium">
                  Semester: {selectedSemester}
                  <button onClick={() => setSelectedSemester("all")}>
                    <X size={12} />
                  </button>
                </span>
              )}
              {selectedCategory !== "all" && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 text-stone-700 font-medium">
                  Type: {selectedCategory}
                  <button onClick={() => setSelectedCategory("all")}>
                    <X size={12} />
                  </button>
                </span>
              )}
              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 font-medium border border-amber-200">
                  Search: "{searchQuery}"
                  <button onClick={() => setSearchQuery("")}>
                    <X size={12} />
                  </button>
                </span>
              )}
              <button
                onClick={resetFilters}
                className="text-xs text-brand hover:underline font-semibold ml-auto"
              >
                Clear All
              </button>
            </div>
          )}
        </div>

        {/* Papers Listing - Department Wise & Course Wise */}
        {groupedPapers.length === 0 ? (
          <div className="bg-white border border-stone-200 rounded-2xl p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto text-stone-400 mb-4">
              <Search size={28} />
            </div>
            <h3 className="text-xl font-bold text-stone-800 mb-2">
              No Question Papers Found
            </h3>
            <p className="text-stone-500 text-sm max-w-md mx-auto mb-6">
              We couldn't find any papers matching your search criteria. Try modifying your search query or reset the filters.
            </p>
            <button
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-xl bg-brand text-white text-sm font-semibold hover:bg-brand/90 transition shadow-sm"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {groupedPapers.map((deptGroup) => {
              const deptMeta = departmentsList.find(
                (d) => d.id === deptGroup.departmentId
              );
              const DeptIcon = deptMeta ? iconMap[deptMeta.icon] || BookOpen : BookOpen;
              const totalDeptPapers = Object.values(deptGroup.semesters).reduce(
                (acc, arr) => acc + arr.length,
                0
              );

              return (
                <div
                  key={deptGroup.departmentId}
                  className="bg-white border border-stone-200 rounded-2xl p-6 md:p-8 shadow-sm"
                >
                  {/* Department Group Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-stone-200 gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center font-bold shrink-0">
                        <DeptIcon size={20} />
                      </div>
                      <div>
                        <h2
                          className="text-2xl md:text-3xl text-brand font-bold"
                          style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                          {deptGroup.departmentName}
                        </h2>
                        <p className="text-xs text-stone-500 font-medium">
                          Department-wise and course-wise examination archives
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center self-start sm:self-auto px-3 py-1 rounded-full bg-stone-100 text-stone-700 text-xs font-semibold">
                      {totalDeptPapers} Question {totalDeptPapers === 1 ? "Paper" : "Papers"}
                    </div>
                  </div>

                  {/* Semesters & Courses */}
                  <div className="mt-6 space-y-6">
                    {Object.entries(deptGroup.semesters).map(([semesterName, papers]) => (
                      <div
                        key={semesterName}
                        className="bg-[#faf8f5] rounded-xl border border-stone-200/80 p-4 md:p-5"
                      >
                        {/* Semester Header */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-brand" />
                            <h3 className="text-base font-bold text-stone-800">
                              {semesterName}
                            </h3>
                          </div>
                          <span className="text-xs text-stone-500 font-medium">
                            {papers.length} {papers.length === 1 ? "Course" : "Courses"}
                          </span>
                        </div>

                        {/* Courses Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                          {papers.map((paper) => (
                            <div
                              key={paper.id}
                              className="bg-white border border-stone-200 hover:border-brand/40 rounded-xl p-4 shadow-sm hover:shadow transition flex flex-col justify-between group"
                            >
                              <div>
                                {/* Top Badges */}
                                <div className="flex items-center justify-between gap-2 mb-2">
                                  <span className="px-2.5 py-0.5 rounded-md bg-brand/10 text-brand font-mono font-bold text-xs tracking-wide">
                                    {paper.courseCode}
                                  </span>
                                  <span className="text-[11px] font-medium text-stone-500">
                                    {paper.fileSize}
                                  </span>
                                </div>

                                {/* Title / Subject */}
                                <h4
                                  className="text-sm font-semibold text-stone-800 leading-snug group-hover:text-brand transition mb-2"
                                  title={paper.title}
                                >
                                  {paper.title}
                                </h4>

                                {/* Metadata Pill Badges */}
                                <div className="flex flex-wrap items-center gap-1.5 mb-3 text-[10px]">
                                  <span className="px-2 py-0.5 rounded bg-stone-100 text-stone-600 font-medium">
                                    {paper.scheme}
                                  </span>
                                  <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200/60 font-medium">
                                    {paper.session}
                                  </span>
                                </div>
                              </div>

                              {/* Action Buttons */}
                              <div className="flex items-center gap-2 pt-3 border-t border-stone-100 mt-2">
                                <button
                                  type="button"
                                  onClick={() => setActivePdfModal(paper)}
                                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand/5 hover:bg-brand text-brand hover:text-white text-xs font-semibold transition"
                                >
                                  <Eye size={14} />
                                  <span>View Paper</span>
                                </button>
                                <a
                                  href={paper.pdfUrl}
                                  download={`${paper.courseCode}_${paper.departmentId}_QP.pdf`}
                                  className="p-1.5 rounded-lg border border-stone-200 text-stone-600 hover:bg-stone-100 hover:text-stone-900 transition"
                                  title="Download PDF"
                                >
                                  <Download size={14} />
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* PDF Modal Viewer */}
      {activePdfModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-5xl h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-stone-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200 bg-stone-50">
              <div className="flex items-center gap-3 pr-4 overflow-hidden">
                <span className="px-2.5 py-1 rounded bg-brand text-white font-mono font-bold text-xs shrink-0">
                  {activePdfModal.courseCode}
                </span>
                <div className="overflow-hidden">
                  <h3 className="text-sm sm:text-base font-bold text-stone-900 truncate">
                    {activePdfModal.title}
                  </h3>
                  <p className="text-xs text-stone-500 truncate">
                    {activePdfModal.departmentName} • {activePdfModal.semester} • {activePdfModal.scheme}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activePdfModal.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-stone-200/70 hover:bg-stone-300 text-stone-700 transition"
                  title="Open in new tab"
                >
                  <ExternalLink size={16} />
                </a>
                <a
                  href={activePdfModal.pdfUrl}
                  download={`${activePdfModal.courseCode}_QP.pdf`}
                  className="p-2 rounded-lg bg-brand text-white hover:bg-brand/90 transition flex items-center gap-1.5 text-xs font-semibold px-3"
                  title="Download PDF"
                >
                  <Download size={15} />
                  <span className="hidden sm:inline">Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActivePdfModal(null)}
                  className="p-2 rounded-lg bg-stone-200/70 hover:bg-stone-300 text-stone-700 transition ml-2"
                  title="Close viewer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Modal PDF Viewer Body */}
            <div className="flex-1 bg-stone-900 relative">
              <object
                data={`${activePdfModal.pdfUrl}#toolbar=1&navpanes=0`}
                type="application/pdf"
                className="w-full h-full border-0"
                title={activePdfModal.title}
              >
                <iframe
                  src={`${activePdfModal.pdfUrl}#toolbar=1&navpanes=0`}
                  title={activePdfModal.title}
                  className="w-full h-full border-0"
                >
                  <div className="flex flex-col items-center justify-center h-full p-8 text-center text-white bg-stone-900">
                    <p className="text-base font-semibold mb-2">Unable to display PDF preview directly in browser.</p>
                    <p className="text-sm text-stone-400 mb-6">You can open the document in a new tab or download it directly.</p>
                    <div className="flex gap-4">
                      <a
                        href={activePdfModal.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-stone-700 hover:bg-stone-600 text-white rounded-lg font-medium text-sm transition flex items-center gap-2"
                      >
                        <ExternalLink size={16} /> Open in New Tab
                      </a>
                      <a
                        href={activePdfModal.pdfUrl}
                        download={`${activePdfModal.courseCode}_QP.pdf`}
                        className="px-4 py-2 bg-brand hover:bg-brand-dark text-white rounded-lg font-medium text-sm transition flex items-center gap-2"
                      >
                        <Download size={16} /> Download PDF
                      </a>
                    </div>
                  </div>
                </iframe>
              </object>
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-2.5 bg-stone-50 border-t border-stone-200 flex items-center justify-between text-xs text-stone-500">
              <span>Exam Session: {activePdfModal.session}</span>
              <span>File Size: {activePdfModal.fileSize}</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default QuestionPaper;
