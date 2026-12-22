import React, { useState } from "react";
import { FaCube, FaVideo, FaImage, FaBars } from "react-icons/fa";
import PointCloudViewer from "../../components/PointCloudViewer";
import DualPointCloudViewer from "../../components/DualPointCloudViewer";

import confidenceUrl from "../../assets/life_science/confidence.mp4?url";
import segTeacherUrl from "../../assets/life_science/seg_teacher.mp4?url";
import depthTeacherUrl from "../../assets/life_science/depth_teacher.mp4?url";
import inferenceComparisonUrl from "../../assets/life_science/inference_comparison_web.mp4?url";

import goodSampleUrl from "../../assets/life_science/GoodSample_cloud.ply?url";
import goodSampleTargetUrl from "../../assets/life_science/GoodSample_Target_cloud.ply?url";
import badSampleUrl from "../../assets/life_science/BadSample_cloud.ply?url";
import badSampleTargetUrl from "../../assets/life_science/BadSample_Target_cloud.ply?url";

export default function LifeScience() {
  const tabs = [
    { id: "good-sample-vs", icon: FaCube, text: "3D Point Cloud - Good Sample" },
    { id: "bad-sample", icon: FaCube, text: "3D Point Cloud - Bad Sample" },
    { id: "video1", icon: FaVideo, text: "Depth Teacher Pixel Confidence" },
    { id: "video2", icon: FaVideo, text: "Segmentation Teacher" },
    { id: "video3", icon: FaVideo, text: "Depth Teacher" },
    { id: "video4", icon: FaVideo, text: "Combined Testset Inference" },
  ];

  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case "good-sample-vs":
        return <DualPointCloudViewer key="good-sample-vs" leftUrl={goodSampleUrl} rightUrl={goodSampleTargetUrl} cameraZ={0.125} />;
      case "bad-sample":
        return <DualPointCloudViewer key="bad-sample" leftUrl={badSampleUrl} rightUrl={badSampleTargetUrl} cameraZ={0.125} />;
      case "video1":
        return (
          <div className="w-full aspect-video bg-gray-900 rounded-2xl border border-gray-700 overflow-hidden shadow-xl flex justify-center items-center">
            <video 
              controls 
              className="w-full h-full object-contain bg-black"
              preload="auto"
              playsInline
              src={confidenceUrl}
              type="video/mp4"
              autoPlay
              loop
              muted
            >
              Your browser does not support the video tag.
            </video>
          </div>
        );
      case "video2":
        return (
          <div className="w-full aspect-video bg-gray-900 rounded-2xl border border-gray-700 overflow-hidden shadow-xl flex justify-center items-center">
            <video 
              controls 
              className="w-full h-full object-contain bg-black"
              preload="auto"
              playsInline
              src={segTeacherUrl}
              type="video/mp4"
              autoPlay
              loop
              muted
            >
              Your browser does not support the video tag.
            </video>
          </div>
        );
      case "video3":
        return (
          <div className="w-full aspect-video bg-gray-900 rounded-2xl border border-gray-700 overflow-hidden shadow-xl flex justify-center items-center">
            <video 
              controls 
              className="w-full h-full object-contain bg-black"
              preload="auto"
              playsInline
              src={depthTeacherUrl}
              type="video/mp4"
              autoPlay
              loop
              muted
            >
              Your browser does not support the video tag.
            </video>
          </div>
        );
      case "video4":
        return (
          <div className="w-full aspect-video bg-gray-900 rounded-2xl border border-gray-700 overflow-hidden shadow-xl flex justify-center items-center">
            <video 
              controls 
              className="w-full h-full object-contain bg-black"
              preload="auto"
              playsInline
              src={inferenceComparisonUrl}
              type="video/mp4"
              autoPlay
              loop
              muted
            >
              Your browser does not support the video tag.
            </video>
          </div>
        );
      default:
        return null;
    }
  };

  const activeTabText = tabs.find((t) => t.id === activeTab)?.text;

  return (
    <div className="min-h-screen pt-32 pb-16 px-4 md:px-8 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-500 to-indigo-500 mb-4">
            Life Science 2026
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Use the tabs below to navigate through the demos.
          </p>
        </div>

        {/* Reusing styling from Main Header for the Tabs */}
        <div className="flex justify-center mb-8 relative z-10 w-full md:w-auto mt-8">
          <div className="w-full md:w-auto p-[2px] rounded-lg md:rounded-full bg-gradient-to-r from-emerald-400 via-cyan-500 to-indigo-500 animate-gradient-x shadow-lg">
            <nav className="bg-gray-900/90 backdrop-blur-md rounded-lg md:rounded-full px-4 md:px-6 py-2.5">
              
              {/* Mobile Tab Menu Button (similar to Header) */}
              <div className="flex justify-between items-center md:hidden px-2 py-1">
                <span className="text-white font-bold opacity-80">
                  Tab: {activeTabText}
                </span>
                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="text-white p-2"
                >
                  <FaBars />
                </button>
              </div>

              {/* Tab Links */}
              <div className={`${isMenuOpen ? 'block' : 'hidden'} md:block mt-2 md:mt-0`}>
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-1 lg:gap-2 py-2 md:py-0">
                  {tabs.map(({ id, icon: Icon, text }) => (
                    <button
                      key={id}
                      onClick={() => {
                        setActiveTab(id);
                        setIsMenuOpen(false);
                      }}
                      className={`px-4 py-2.5 md:py-1.5 rounded-lg md:rounded-full text-sm font-medium
                        transition-all duration-300 flex items-center justify-start md:justify-center gap-2
                        hover:bg-white/10 w-full md:w-auto
                        ${
                          activeTab === id
                            ? "bg-white/15 text-white shadow-sm"
                            : "text-gray-300 hover:text-white"
                        }
                      `}
                    >
                      <Icon
                        className={`text-base ${
                          activeTab === id ? "scale-110 text-cyan-400" : ""
                        }`}
                      />
                      <span>{text}</span>
                    </button>
                  ))}
                </div>
              </div>
            </nav>
          </div>
        </div>

        {/* Content Area */}
        <div className="w-full mt-8 animate-fade-in transition-all duration-500 ease-in-out">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}