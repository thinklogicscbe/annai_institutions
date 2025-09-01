import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import About from "./About/About";
import Courses from "./Courses/Courses";
import PharmNav from "./Pharmnavbar/PharmacyNav";
import LabFacilities from "./Lab Facilities/LabFacilities";
import StudentLife from "./Student Life/StudentLife";
import PharmFooter from "./PharmFooter";
import "./PharmacyCollege.scss"; // Import the SCSS file
import "font-awesome/css/font-awesome.min.css";
import PharmBanner from "./PharmBanner/PharmBanner";
import MarqueeDisplay from "../../components/marquee/MarqueeDisplay";
import Carousel from "../../components/carousel1/Carousel";
import banner from "../../assets/pharmacy banner.jpg";
import bpharm from "../../assets/b.pharm.jpg";
import EnquireButton from "../../components/enquiryButton/EnquiryButton"
import SocialMediaIcons from "../../components/socialMediaIcons/SocialMediaIcons";
import TopNav from "../ArtsAndScience/TopNav/TopNav";
const PharmacyCollege = () => {
  const location = useLocation();
  const [activeLink, setActiveLink] = useState(location.hash);
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll(".section");
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const offset = window.innerHeight * 0.3; // Adjust the offset as needed
        if (rect.top >= -offset && rect.bottom <= window.innerHeight - offset) {
          setActiveLink("#" + section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="PharmacyCollege">
      <div id= "" className="section">
     <TopNav/>
     
      </div>
      {/* Your navigation component */}
      <div id="pharmNav" className="section">
        <PharmNav />
      </div>

<div>
<SocialMediaIcons 
        facebookLink="https://www.facebook.com"
        instagramLink="https://www.instagram.com/annai_colleges?igsh=N2RhYXp0eTB1N3li"
        linkedinLink="https://www.linkedin.com/company/annai-educational-institutions/"
      />
</div>
      <div id="pharmbanner" className="section">
        <PharmBanner />
      </div>
      {/* Pass the text to MarqueeDisplay */}

      {/* Sections */}
      <div id="about" className="section">
        <About />
      </div>
      <div id="courses" className="section">
        <Courses />
      </div>
      <div id="lab-facilities" className="section">
        <LabFacilities />
      </div>
      <div id="student-life" className="section">
        <StudentLife />
      </div>

      {/* Add more sections for other components */}
      <PharmFooter />
      <div class="floating-enquiry-icon">
        <a
          href="your_google_form_link_here"
          class="enquiry-link"
          target="_blank"
        >
          <i class="fa fa-question"></i>
        </a>
      </div>
      <div class="floating-enquiry-icon">
        <a href="your_enquiry_link_here" class="enquiry-link" target="_blank">
          <i class="fa fa-question"></i>
        </a>
      </div>
      {/* WhatsApp icon code */}
      <div className="floating-whatsapp-icon">
        {/* You can add an anchor tag or a button for the WhatsApp link */}
        <a
          href="https://api.whatsapp.com/send/?phone=919087251777&text&type=phone_number&app_absent=0"
          class="floating-whatsapp-icon"
        >
          <i class="fa fa-whatsapp"></i>
        </a>
      </div>
      <EnquireButton/>
    </div>
  );
};

export default PharmacyCollege;
