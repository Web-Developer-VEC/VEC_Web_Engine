import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Banner from "../Banner";
import LoadComp from "../LoadComp";
import ScrollToTopButton from "../ScrollToTopButton";
import { FileText, ExternalLink, Mail, Briefcase, GraduationCap, Wrench, Info } from "lucide-react";

function Career() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [teachingStaff, setTeachingStaff] = useState([]);
  const [nonTeachingStaff, setNonTeachingStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const formUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLSdzOYGuOJVllSmrlYQN9rXvCpB7meQYfv6VYS2QDTLV1cIQSw/viewform";

  const BASE_URL = (process.env.REACT_APP_BASE_URL || "").replace(/\/+$/, "");
  const UrlParser = (path) => {
    if (!path) return "#";
    if (path.startsWith("http://") || path.startsWith("https://")) {
      return encodeURI(path);
    }
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return encodeURI(`${BASE_URL}${cleanPath}`);
  };

  useEffect(() => {
    const fetchCareers = async () => {
      try {
        setLoading(true);
        const response = await axios.post("/api/main-backend/career", {
          type: "careers",
        });

        const rawData = response.data?.data;
        if (rawData) {
          if (Array.isArray(rawData)) {
            const teaching = [];
            const nonTeaching = [];

            rawData.forEach((item, index) => {
              const formattedItem = {
                id: index + 1,
                title: item.title,
                pdf_path: item.pdf_path,
              };

              if (item.category === "teaching") {
                teaching.push(formattedItem);
              } else if (item.category === "non_teaching") {
                nonTeaching.push(formattedItem);
              } else {
                const lower = (item.title || "").toLowerCase();
                if (lower.includes("instructor") || lower.includes("non-teaching") || lower.includes("lab")) {
                  nonTeaching.push(formattedItem);
                } else {
                  teaching.push(formattedItem);
                }
              }
            });

            setTeachingStaff(teaching);
            setNonTeachingStaff(nonTeaching);
          } else if (typeof rawData === "object") {
            if (Array.isArray(rawData.teaching)) {
              setTeachingStaff(rawData.teaching);
            }
            if (Array.isArray(rawData.non_teaching)) {
              setNonTeachingStaff(rawData.non_teaching);
            }
          }
        }
      } catch (error) {
        console.error("Error fetching Career data:", error);
        if (error.response?.data?.status === 429) {
          navigate("/ratelimit", {
            state: { msg: error.response.data.message },
          });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCareers();
  }, [navigate]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!isOnline) {
    return (
      <div className="h-screen flex items-center justify-center md:mt-[15%] md:block">
        <LoadComp txt={"You are offline"} />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center md:mt-[15%] md:block">
        <LoadComp txt={"Loading careers..."} />
      </div>
    );
  }

  const hasVacancies = teachingStaff.length > 0 || nonTeachingStaff.length > 0;

  return (
    <div className="min-h-screen bg-white dark:bg-drkp text-gray-800 dark:text-drkt font-poppi transition-colors duration-300">
      <Banner
        backgroundImage="./Banners/aboutvec.webp"
        headerText="Careers"
        subHeaderText="Velammal Engineering College"
      />

      {/* Main Container - Responsive layout matching site */}
      <div className="w-full max-w-5xl xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10 sm:space-y-12">
        {/* 1. Original Google Form Card (Always visible) */}
        <div className="w-full rounded-2xl bg-white dark:bg-drkts p-6 sm:p-8 md:p-10 font-roboto border border-gray-200 dark:border-gray-700/80 border-t-8 border-t-[#673ab7] shadow-sm hover:shadow-md transition-shadow">
          <h2 className="mb-3 text-2xl font-normal text-gray-900 dark:text-white sm:text-3xl">
            Faculty Application form - VEC
          </h2>
          <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
            <span className="text-red-500">*</span> Indicates required question
          </p>
          <a
            href={formUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-md bg-[#673ab7] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#5e35b1] shadow-xs"
          >
            Fill out form
          </a>
          <div className="mt-6 text-xs text-gray-500 dark:text-gray-400">
            <span className="font-medium text-gray-600 dark:text-gray-300">
              Google Forms
            </span>{" "}
            · This form was created inside of Velammal Engineering College.
          </div>
        </div>

        {/* 2. Official Current Vacancy Positions Section - ONLY shown if vacancies exist in DB */}
        {hasVacancies && (
          <div className="w-full bg-white dark:bg-drkts rounded-2xl border border-gray-200 dark:border-gray-700/80 shadow-md p-5 sm:p-8 md:p-10 font-poppi transition-all">
            
            {/* Main Section Header */}
            <div className="mb-6 sm:mb-8">
              <div className="flex items-center gap-2.5 mb-2">
                <Briefcase className="w-6 h-6 sm:w-7 sm:h-7 text-accn dark:text-secd shrink-0" />
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-accn dark:text-drkt">
                  Current Vacancy Positions:
                </h3>
              </div>
              <div className="w-24 sm:w-32 h-1 bg-secd dark:bg-drks rounded-full mb-4"></div>
              
              {/* Introductory Notice */}
              <p className="text-sm sm:text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                Applications are invited from eligible and qualified candidates for the following Teaching and Non-Teaching positions.
              </p>
            </div>

            {/* Teaching Staff Section */}
            {teachingStaff.length > 0 && (
              <div className="mb-8 sm:mb-10">
                <div className="flex items-center gap-2 mb-3 sm:mb-4">
                  <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-accn dark:text-secd shrink-0" />
                  <h4 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 dark:text-white">
                    Teaching Staff:
                  </h4>
                </div>

                <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 shadow-xs">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm md:text-base">
                    <thead>
                      <tr className="bg-accn dark:bg-drkb text-white">
                        <th className="py-3 sm:py-3.5 px-3 sm:px-6 w-12 sm:w-20 text-center font-semibold text-xs sm:text-sm tracking-wide">
                          S.No
                        </th>
                        <th className="py-3 sm:py-3.5 px-3 sm:px-6 font-semibold text-xs sm:text-sm tracking-wide">
                          Job Title / Position
                        </th>
                        <th className="py-3 sm:py-3.5 px-3 sm:px-6 w-32 sm:w-44 text-center font-semibold text-xs sm:text-sm tracking-wide">
                          Notification
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700/80">
                      {teachingStaff.map((job, idx) => (
                        <tr
                          key={job.id || idx}
                          className="even:bg-gray-50/70 dark:even:bg-drkp/40 hover:bg-[#fffae6]/70 dark:hover:bg-drkb/80 transition-colors"
                        >
                          <td className="py-3.5 sm:py-4 px-3 sm:px-6 text-center font-semibold text-gray-700 dark:text-gray-300">
                            {idx + 1}
                          </td>
                          <td className="py-3.5 sm:py-4 px-3 sm:px-6 font-medium text-gray-900 dark:text-white leading-snug">
                            {job.title}
                          </td>
                          <td className="py-3.5 sm:py-4 px-3 sm:px-6 text-center">
                            {job.pdf_path ? (
                              <a
                                href={UrlParser(job.pdf_path)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-secd hover:bg-accn text-black hover:text-white dark:bg-drks dark:text-black dark:hover:bg-accn dark:hover:text-white font-medium text-xs sm:text-sm transition-all duration-200 shadow-xs"
                              >
                                <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                                <span>PDF File</span>
                                <ExternalLink className="w-3 h-3 opacity-75 shrink-0" />
                              </a>
                            ) : (
                              <span className="text-gray-400 text-xs sm:text-sm">PDF File</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Non teaching Staff Section */}
            {nonTeachingStaff.length > 0 && (
              <div className="mb-8 sm:mb-10">
                <div className="flex items-center gap-2 mb-3 sm:mb-4">
                  <Wrench className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-accn dark:text-secd shrink-0" />
                  <h4 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 dark:text-white underline underline-offset-4 decoration-secd">
                    Non teaching Staff
                  </h4>
                </div>

                <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 shadow-xs">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm md:text-base">
                    <thead>
                      <tr className="bg-accn dark:bg-drkb text-white">
                        <th className="py-3 sm:py-3.5 px-3 sm:px-6 w-12 sm:w-20 text-center font-semibold text-xs sm:text-sm tracking-wide">
                          S.No
                        </th>
                        <th className="py-3 sm:py-3.5 px-3 sm:px-6 font-semibold text-xs sm:text-sm tracking-wide">
                          Job Title / Position
                        </th>
                        <th className="py-3 sm:py-3.5 px-3 sm:px-6 w-32 sm:w-44 text-center font-semibold text-xs sm:text-sm tracking-wide">
                          Notification
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700/80">
                      {nonTeachingStaff.map((job, idx) => (
                        <tr
                          key={job.id || idx}
                          className="even:bg-gray-50/70 dark:even:bg-drkp/40 hover:bg-[#fffae6]/70 dark:hover:bg-drkb/80 transition-colors"
                        >
                          <td className="py-3.5 sm:py-4 px-3 sm:px-6 text-center font-semibold text-gray-700 dark:text-gray-300">
                            {idx + 1}
                          </td>
                          <td className="py-3.5 sm:py-4 px-3 sm:px-6 font-medium text-gray-900 dark:text-white leading-snug">
                            {job.title}
                          </td>
                          <td className="py-3.5 sm:py-4 px-3 sm:px-6 text-center">
                            {job.pdf_path ? (
                              <a
                                href={UrlParser(job.pdf_path)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-secd hover:bg-accn text-black hover:text-white dark:bg-drks dark:text-black dark:hover:bg-accn dark:hover:text-white font-medium text-xs sm:text-sm transition-all duration-200 shadow-xs"
                              >
                                <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                                <span>PDF File</span>
                                <ExternalLink className="w-3 h-3 opacity-75 shrink-0" />
                              </a>
                            ) : (
                              <span className="text-gray-400 text-xs sm:text-sm">PDF File</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Criteria Note Card */}
            <div className="bg-[#fffae6] dark:bg-drkb border-l-4 border-secd dark:border-drks p-4 sm:p-5 rounded-r-xl mb-8 sm:mb-10 flex items-start gap-3.5">
              <Info className="w-5 h-5 text-accn dark:text-secd shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm md:text-base text-gray-800 dark:text-gray-200 leading-relaxed">
                Interested and eligible candidates are requested to refer to the respective notification PDFs for detailed eligibility criteria and application procedures.
              </p>
            </div>

            {/* How to Apply Section */}
            <div className="border-t border-gray-200 dark:border-gray-700/80 pt-6 sm:pt-8">
              <h4 className="text-base sm:text-lg md:text-xl font-bold text-accn dark:text-drkt mb-2">
                How to Apply:
              </h4>
              <p className="text-xs sm:text-sm md:text-base text-gray-700 dark:text-gray-300 mb-4">
                Interested candidates are requested to send their detailed resume to:
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50 dark:bg-drkb p-4 sm:p-5 rounded-xl border border-gray-200 dark:border-gray-700">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs sm:text-sm md:text-base font-bold text-gray-900 dark:text-white">
                    Email:
                  </span>
                  <a
                    href="mailto:vec.hr@velammal.edu.in"
                    className="text-xs sm:text-sm md:text-base font-semibold text-accn dark:text-drka hover:underline break-all"
                  >
                    vec.hr@velammal.edu.in
                  </a>
                </div>
                <a
                  href="mailto:vec.hr@velammal.edu.in?subject=Application%20for%20Faculty%2FStaff%20Vacancy%20at%20VEC"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-accn hover:bg-[#600000] text-white text-xs sm:text-sm md:text-base font-medium rounded-lg transition-colors shrink-0 shadow-xs"
                >
                  <Mail className="w-4 h-4" />
                  <span>Apply via Email</span>
                </a>
              </div>
            </div>

          </div>
        )}
      </div>

      <ScrollToTopButton />
    </div>
  );
}

export default Career;
