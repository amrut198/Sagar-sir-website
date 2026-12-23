"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";

export type Lang = "en" | "mr";

const STORAGE_KEY = "sagar-lang";

const en: Record<string, string> = {
  "common.home": "Home",
  "header.aboutMe": "About Me",
  "header.courses": "Courses",
  "header.gallery": "Gallery",
  "header.mentorship": "Mentorship",
  "header.growthCommunity": "Growth Community",
  "header.accessCourses": "Access Courses",
  "header.coursesLabel": "COURSES",
  "header.allCourses": "All Courses",
  "header.business10": "Business 1.0",
  "header.salesMarketing": "Sales & Marketing",
  "header.businessCanvas": "Business Canvas",
  "header.linkedInGrowth": "LinkedIn Growth",
  "header.ultimateBundle": "Ultimate Business Bundle",
  "hero.rolePrefix": "I'm a",
  "hero.roleSuffix": "",
};

const mr: Record<string, string> = {
  "common.home": "मुख्यपृष्ठ",
  "header.aboutMe": "माझ्याबद्दल",
  "header.courses": "अभ्यासक्रम",
  "header.gallery": "गॅलरी",
  "header.mentorship": "मार्गदर्शन",
  "header.growthCommunity": "ग्रोथ कम्युनिटी",
  "header.accessCourses": "अभ्यासक्रम अनुसरण करा",
  "header.coursesLabel": "अभ्यासक्रम",
  "header.allCourses": "सर्व अभ्यासक्रम",
  "header.business10": "सागर बाबर यांचा व्यवसाय १.०",
  "header.salesMarketing": "सागर बाबर यांचा विक्री आणि विपणन",
  "header.businessCanvas": "व्यवसाय कॅनव्हास",
  "header.linkedInGrowth": "लिंक्डइन ग्रोथ",
  "header.ultimateBundle": "अंतिम व्यवसाय बंडल",
  "hero.rolePrefix": "मी",
  "hero.roleSuffix": "आहे",

  /* ---------- hero ---------- */
  "Marathi SME Business Coach": "मराठी SME बिझनेस कोच",
  "Top 100 Impact Leader · 2021": "टॉप 100 इम्पॅक्ट लीडर · 2021",
  Online: "ऑनलाइन",
  "Courses in Marathi": "मराठीतील अभ्यासक्रम",
  "Business Coach": "बिझनेस कोच",
  "Chief AI Officer": "चीफ एआय ऑफिसर",
  Entrepreneur: "उद्योजक",
  Educator: "शिक्षक",
  Speaker: "वक्ता",
  "I teach Marathi business owners how to get customers, control cash and build a team, in simple Marathi. Start with one course for ₹999.":
    "ग्राहक कसे मिळवायचे, पैसा कसा सांभाळायचा आणि टीम कशी उभी करायची, हे मी मराठी व्यवसाय मालकांना सरळ मराठीत शिकवतो. सुरुवात ₹999 च्या एका कोर्सपासून करा.",
  "Explore Courses": "अभ्यासक्रम पहा",
  "1-on-1 Mentorship": "1-ऑन-1 मार्गदर्शन",
  "Access Courses": "अभ्यासक्रम अनुसरण करा",
  "About Me": "माझ्याबद्दल",
  Courses: "अभ्यासक्रम",
  Mentorship: "मार्गदर्शन",
  "All Courses": "सर्व अभ्यासक्रम",
  "Explore the complete catalogue": "संपूर्ण सूची पहा",
  "About Sagar Babar": "सागर बाबर बद्दल",
  "Learners enrolled": "नोंदणीकृत शिकणारे",
  "Talks delivered": "सादर केलेली व्याख्याने",
  "Professional reach": "व्यावसायिक पोहोच",
  "5000+ Learners": "5000+ शिकणारे",
  "Entrepreneurs mentored": "मार्गदर्शित उद्योजक",
  "Top 100 Impact Leader": "टॉप 100 इम्पॅक्ट लीडर",
  "Building businesses that last.": "टिकाऊ व्यवसाय उभारणे.",
  "The Sagar Babar way": "सागर बाबर पद्धत",
  SCROLL: "स्क्रोल",

  /* ---------- excellence ---------- */
  "Trusted Excellence": "विश्वासार्ह उत्कृष्टता",
  "Credentials that back every lesson": "प्रत्येक धड्याला आधार देणाऱ्या कामगिरी",
  Credential: "कामगिरी",
  "Recognised for impact": "प्रभावासाठी सन्मानित",
  "President, and Chief AI Officer": "अध्यक्ष आणि चीफ एआय ऑफिसर",
  "Comsense Technologies": "कॉमसेन्स टेक्नॉलॉजीज",
  "5000+ Learners Enrolled": "5000+ नोंदणीकृत शिकणारे",
  "Across all courses": "सर्व अभ्यासक्रमांमध्ये",
  "200M+ Professional": "200M+ व्यावसायिक पोहोच",
  "Across platforms": "सर्व प्लॅटफॉर्मवर",
  "Only Marathi SME Business Coach": "एकमेव मराठी SME बिझनेस कोच",
  "In simple Marathi": "सरळ मराठीत",

  /* ---------- about ---------- */
  "The Pilot": "पहिला भाग",
  "About Sagar": "सागर बद्दल",
  STARRING: "मुख्य भूमिका",
  "Sagar Babar is a technology-driven entrepreneur, strategic business mentor, and Chief AI Officer at Comsense Technologies, leading innovation and long-term business strategy.":
    "सागर बाबर हे तंत्रज्ञान-चालित उद्योजक, व्यावसायिक मार्गदर्शक आणि कॉमसेन्स टेक्नॉलॉजीजचे चीफ एआय ऑफिसर आहेत नावीन्य आणि दीर्घकालीन व्यवसाय धोरणाचे नेतृत्व करणारे.",
  "He works with entrepreneurs to enable sustainable growth through clarity, systems, and execution.":
    "ते उद्योजकांसोबत स्पष्टता, प्रणाली आणि अंमलबजावणीद्वारे शाश्वत वाढ साध्य करण्यासाठी काम करतात.",
  "Students Mentored": "मार्गदर्शित विद्यार्थी",
  "Speaking Platforms": "भाषण मंच",
  "Digital Views": "डिजिटल दृश्ये",
  "Entrepreneurship is not about speed or scale alone it is about building businesses that last.":
    "उद्योजकता केवळ वेग किंवा आकाराबद्दल नाही ती टिकाऊ व्यवसाय उभारण्याबद्दल आहे.",
  "As said by Sagar": "सागर यांचे म्हणणे",
  "As said by Sagar.": "सागर यांचे म्हणणे.",
  "Entrepreneurship is not about speed or scale alone - it is about building businesses that last.":
    "उद्योजकता केवळ वेग किंवा आकाराबद्दल नाही ती टिकाऊ व्यवसाय उभारण्याबद्दल आहे.",

  /* ---------- expertise ---------- */
  "4 Seasons": "4 सीझन",
  "Multi-Dimensional Expertise": "बहुआयामी कुशलता",
  "One person, four roles hover or tap each to see the story behind it.":
    "एक व्यक्ती, चार भूमिका प्रत्येकावर होवर किंवा टॅप करून मागील कथा जाणून घ्या.",
  Season: "सीझन",
  Role: "भूमिका",
  of: "पैकी",
  "CEO of multiple ventures with real-world business-building experience.": "अनेक उपक्रमांचे CEO वास्तविक व्यवसाय-उभारणीचा अनुभव.",
  "As President and Chief AI Officer at Comsense Technologies, Sagar leads innovation and long-term business strategy bringing hands-on experience of building and running ventures into everything he teaches.":
    "कॉमसेन्स टेक्नॉलॉजीजमधील अध्यक्ष आणि चीफ एआय ऑफिसर म्हणून सागर नावीन्य आणि दीर्घकालीन व्यवसाय धोरणाचे नेतृत्व करतात उभारणी आणि संचालनाचा व्यावहारिक अनुभव ते जे शिकवतात त्या प्रत्येक गोष्टीत आणतात.",
  "CEO of multiple ventures": "अनेक उपक्रमांचे CEO",
  "President & Chief AI Officer": "अध्यक्ष आणि चीफ एआय ऑफिसर",
  "Technology-driven growth": "तंत्रज्ञान-चालित वाढ",
  "Guides founders on fundamentals, funding, and growth.": "संस्थापकांना पाया, वित्त आणि वाढीमध्ये मार्गदर्शन करतात.",
  "As the only Marathi SME Business Coach, he helps founders bring structure to growing businesses clear fundamentals, sound funding decisions and systems built for sustainable growth, explained in simple Marathi.":
    "एकमेव मराठी SME बिझनेस कोच म्हणून ते संस्थापकांना वाढत्या व्यवसायाला संरचना देण्यास मदत करतात स्पष्ट पाया, विवेकी वित्तीय निर्णय आणि शाश्वत वाढीसाठी तयार प्रणाली, सरळ मराठीत समजावून सांगतात.",
  "1-on-1 mentorship": "1-ऑन-1 मार्गदर्शन",
  "Fundamentals · Funding · Growth": "पाया · वित्त · वाढ",
  "Mentored 5,000+ entrepreneurs in practical business skills.": "5,000+ उद्योजकांना व्यावहारिक व्यवसाय कौशल्यांचे प्रशिक्षण दिले.",
  "Through structured courses like Business 1.0, Sales & Marketing, Business Canvas and LinkedIn Growth, he turns real enterprise experience into practical, step-by-step learning that entrepreneurs apply directly to their businesses.":
    "बिझनेस 1.0, सेल्स अ‍ॅण्ड मार्केटिंग, बिझनेस कॅनव्हास आणि लिंक्डइन ग्रोथ सारख्या संरचित अभ्यासक्रमांद्वारे ते खऱ्या एंटरप्राईझ अनुभवाला व्यावहारिक, टप्प्याटप्प्याच्या शिक्षणात बदलतात जे उद्योजक थेट आपल्या व्यवसायात वापरतात.",
  "5,000+ learners enrolled": "5,000+ नोंदणीकृत शिकणारे",
  "5 structured courses": "5 संरचित अभ्यासक्रम",
  "Taught in simple Marathi": "सरळ मराठीत शिकवले",
  "Delivered 100+ talks on leadership and growth.": "नेतृत्व आणि वाढवर 100+ व्याख्याने सादर केली.",
  "Recognised as a Top 100 Impact Leader (2021), Sagar has shared the stage with world-renowned leaders and carries his message on leadership, entrepreneurship and growth to a professional reach of 200M+.":
    "टॉप 100 इम्पॅक्ट लीडर (2021) म्हणून सन्मानित सागर यांनी जगप्रसिद्ध नेत्यांसोबत मंच शेअर केले आहे नेतृत्व, उद्योजकता आणि वाढीचा संदेश 200M+ व्यावसायिक पोहोचीपर्यंत नेतात.",
  "100+ talks delivered": "100+ व्याख्याने सादर",
  "200M+ professional": "200M+ व्यावसायिक पोहोच",

  /* ---------- how i help ---------- */
  "Top 10 · ways I help": "टॉप 10 · मदतीचे मार्ग",
  "How I Help": "मी कशी मदत करतो",
  "The Mindset": "मानसिकता",
  "Entrepreneurial Mindset": "उद्योजकीय मानसिकता",
  "Enabling structured and sustainable growth across entrepreneurship and education.":
    "उद्योजकता आणि शिक्षणात संरचित आणि शाश्वत वाढ सक्षम करणे.",
  "The Foundation": "पाया",
  "Business Fundamentals": "व्यवसायाचा पाया",
  "Helping individuals and institutions bridge ideas with real-world application through practical learning and mentoring.":
    "व्यावहारिक शिक्षण आणि मार्गदर्शनाद्वारे व्यक्ती आणि संस्थांना कल्पना आणि वास्तवातील अंमलबजावणी जोडण्यास मदत.",
  "The Execution": "अंमलबजावणी",
  "Disciplined Execution": "शिस्तबद्ध अंमलबजावणी",
  "Collaborating with academia and industry to build resilient enterprises and future-ready talent.":
    "मजबूत उपक्रम आणि भविष्य-सज्ज प्रतिभा निर्माण करण्यासाठी शिक्षणजगत आणि उद्योगाशी सहयोग.",
  "Personal guidance": "वैयक्तिक मार्गदर्शन",
  "Direct guidance for founders on fundamentals, funding, and growth.": "संस्थापकांसाठी पाया, वित्त आणि वाढीवर थेट मार्गदर्शन.",
  "Idea to revenue": "कल्पनेपासून महसूल",
  "Build a structured business from idea to ₹2 Crore revenue.": "कल्पनेपासून ₹2 कोटी महसूलापर्यंत संरचित व्यवसाय उभारा.",
  "Revenue engine": "महसूल इंजिन",
  "Sales & Marketing": "सेल्स अ‍ॅण्ड मार्केटिंग",
  "Predictable customer acquisition systems and actionable frameworks.": "अनुमानित ग्राहक-मिळवणी प्रणाली आणि व्यावहारिक फ्रेमवर्क.",
  "Model clarity": "मॉडेल स्पष्टता",
  "Validate your idea with a practical 9-step framework.": "तुमच्या कल्पनेला व्यावहारिक 9-चरण फ्रेमवर्कसह प्रमाणित करा.",
  "Personal brand": "वैयक्तिक ब्रँड",
  "Build a powerful personal brand and consistent B2B leads.": "बळकट वैयक्तिक ब्रँड आणि सातत्यपूर्ण B2B लीड्स तयार करा.",
  "At scale": "मोठ्या प्रमाणावर",
  "Institution Programs": "संस्था कार्यक्रम",
  "Structured entrepreneurship programs based on the Sagar Babar Course.":
    "सागर बाबर कोर्सवर आधारित संरचित उद्योजकता कार्यक्रम.",
  "In your language": "तुमच्या भाषेत",
  "Simple Marathi": "सरळ मराठी",
  "Every course taught in simple, practical Marathi.": "प्रत्येक अभ्यासक्रम सरळ, व्यावहारिक मराठीत.",

  /* ---------- stage ---------- */
  "Awards season": "पुरस्कार सीझन",
  "Top Moments": "मुख्य क्षण",

  /* ---------- health check ---------- */
  "How much time do I need every week?": "दर आठवड्याला किती वेळ लागेल?",
  "About an hour on most evenings is enough for a course. You can stop and continue whenever the shop is busy, because the lessons are recorded.": "कोर्ससाठी बहुतेक संध्याकाळी साधारण एक तास पुरेसा आहे. धडे रेकॉर्ड केलेले आहेत, त्यामुळे दुकानात गर्दी असेल तेव्हा थांबून नंतर पुढे सुरू करता येतं.",
  "Before you buy any course": "कोणताही कोर्स घेण्याआधी",
  "A Five-Minute Health Check": "पाच मिनिटांची व्यवसाय तपासणी",
  "Answer yes or no to each one. If you say no to three or more, begin with the basics.": "प्रत्येक प्रश्नाचं उत्तर हो किंवा नाही असं द्या. तीन किंवा जास्त उत्तरं नाही असतील, तर मूलभूत गोष्टींपासून सुरुवात करा.",
  "Do you know the profit on your three best-selling items?": "सर्वात जास्त विकल्या जाणाऱ्या तीन वस्तूंवरचा नफा तुम्हाला माहीत आहे का?",
  "Count every cost, including packing, wastage and your own time. The purchase price alone will mislead you.": "पॅकिंग, वाया जाणारा माल आणि तुमचा स्वतःचा वेळ धरून प्रत्येक खर्च मोजा. फक्त खरेदी किंमत पाहिली तर अंदाज चुकतो.",
  "Can you say how much customers owe you today?": "आज ग्राहकांकडून किती पैसे येणे बाकी आहेत, ते सांगता येईल का?",
  "If you have to open three notebooks to answer, make one list with names, amounts and dates.": "उत्तरासाठी तीन वह्या उघडाव्या लागत असतील, तर नाव, रक्कम आणि तारीख असलेली एकच यादी बनवा.",
  "Do more than half your sales come from repeat customers?": "अर्ध्याहून जास्त विक्री पुन्हा येणाऱ्या ग्राहकांकडून होते का?",
  "If they do not, find out why people buy once and stop, before you spend on advertising.": "होत नसेल, तर जाहिरातीवर खर्च करण्याआधी लोक एकदाच खरेदी करून का थांबतात ते शोधा.",
  "Could the business run for one week without you?": "तुमच्याशिवाय व्यवसाय एक आठवडा चालेल का?",
  "Write down the jobs that would stop. The first one on that list is the first one to hand over.": "कोणती कामं थांबतील ते लिहून काढा. यादीतलं पहिलं काम सर्वात आधी दुसऱ्याकडे सोपवा.",
  "Is business money kept apart from household money?": "व्यवसायाचे पैसे घरखर्चापासून वेगळे ठेवता का?",
  "A second bank account is enough to begin. Without it you cannot tell if the business earned anything.": "सुरुवातीला दुसरं बँक खातं पुरेसं आहे. त्याशिवाय व्यवसायाने काही कमावलं का, ते कळत नाही.",
  "Mostly no? Business 1.0 covers pricing, cash flow, customers and team in that order. If you said yes to most of them and growth has still stopped, the trouble is usually in sales or in systems, so look at Sales & Marketing or the mentorship. If you were not sure how to answer, begin by writing down your sales every evening for two weeks.": "जास्त उत्तरं नाही आहेत? बिझनेस १.० मध्ये किंमत, कॅश फ्लो, ग्राहक आणि टीम हे विषय याच क्रमाने येतात. बहुतेक उत्तरं हो असूनही वाढ थांबली असेल, तर अडचण सहसा विक्रीत किंवा कामाच्या पद्धतीत असते. त्यासाठी सेल्स आणि मार्केटिंग कोर्स किंवा मेंटरशिप पाहा. उत्तर देता आलं नसेल, तर दोन आठवडे रोज संध्याकाळी विक्री लिहून ठेवा.",
  "Eka Dishecha Shodh": "एका दिशेचा शोध",
  "Switch to light mode": "लाइट मोड वापरा",
  "Switch to dark mode": "डार्क मोड वापरा",
  "Light mode": "लाइट मोड",
  "Dark mode": "डार्क मोड",
  "Impact Leader": "इम्पॅक्ट लीडर",
  Leadership: "नेतृत्व",
  "Recognised as one of the Top 100 Impact Leaders of 2021.": "2021 च्या टॉप 100 इम्पॅक्ट लीडरमध्ये सन्मानित.",
  "Leading innovation and long-term business strategy.": "नावीन्य आणि दीर्घकालीन व्यवसाय धोरणाचे नेतृत्व.",
  Learners: "शिकणारे",
  "Sagar Babar Courses": "सागर बाबर अभ्यासक्रम",
  "Mentored in practical business skills across every course.": "प्रत्येक अभ्यासक्रमात व्यावहारिक व्यवसाय कौशल्यांचे मार्गदर्शन.",
  Reach: "पोहोच",
  "Carrying the message of building businesses that last.": "टिकाऊ व्यवसाय उभारणीचा संदेश पोहोचवणे.",
  "First of its kind": "प्रथम प्रकारचा",
  "Marathi Entrepreneurship": "मराठी उद्योजकता",
  "Practical business coaching for founders, in simple Marathi.": "संस्थापकांसाठी व्यावहारिक बिझनेस कोचिंग सरळ मराठीत.",
  "A Legacy of Global Recognition": "जागतिक मान्यतेचा वारसा",
  "on stage": "मंचावर",
  "Sharing the Stage with World-Renowned Leaders": "जगप्रसिद्ध नेत्यांसोबत मंच शेअर करताना",
  "Sharing the stage": "मंच शेअर",
  "With Shri Devendra Fadnavis": "श्री देवेंद्र फडणवीस यांच्यासोबत",
  "With Will Smith": "विल स्मिथ यांच्यासोबत",

  /* ---------- courses ---------- */
  Originals: "ओरिजिनल्स",
  "5 Originals": "5 ओरिजिनल्स",
  "Our Courses": "आमचे अभ्यासक्रम",
  "These courses are developed from real entrepreneurial and enterprise experience, refined through engagement with market leaders, experts, and institutions. Each course addresses a specific stage of the entrepreneurial and business journey.":
    "हे अभ्यासक्रम खऱ्या उद्योजकीय आणि एंटरप्राईझ अनुभवातून तयार झाले आहेत बाजारपेठेतील नेते, तज्ज्ञ आणि संस्थांशी संवादातून परिष्कृत. प्रत्येक अभ्यासक्रम उद्योजकीय आणि व्यवसाय प्रवासाच्या एका विशिष्ट टप्प्यासाठी आहे.",
  "SCROLL TO BROWSE →": "ब्राउझ करण्यासाठी स्क्रोल करा →",
  COURSES: "अभ्यासक्रम",
  ORIGINAL: "ओरिजिनल",
  Course: "अभ्यासक्रम",
  "View Course": "अभ्यासक्रम पहा",
  Open: "उघडा",
  "Business 1.0": "बिझनेस 1.0",
  "Build a structured business from idea to ₹2 Crore revenue": "कल्पनेपासून ₹2 कोटी महसूलापर्यंत संरचित व्यवसाय उभारा",
  "Learn step-by-step business setup foundations": "टप्प्याटप्प्याने व्यवसाय सुरुवातीचा पाया शिका",
  "Clear understanding of finance, operations & systems": "वित्त, कारभार आणि प्रणालींची स्पष्ट समज",
  "Frameworks to scale business sustainably": "व्यवसाय शाश्वतरित्या वाढवण्यासाठी फ्रेमवर्क",
  "Master practical sales and marketing strategies that drive revenue": "महसूल वाढवणाऱ्या व्यावहारिक विक्री आणि विपणन धोरणे आत्मसात करा",
  "Build predictable customer acquisition systems": "अनुमानित ग्राहक-मिळवणी प्रणाली तयार करा",
  "Understand channels, funnels, and customer psychology": "चॅनेल, फनेल आणि ग्राहक मानसशास्त्र समजून घ्या",
  "Boost conversions with actionable frameworks": "व्यावहारिक फ्रेमवर्कद्वारे कन्व्हर्झन वाढवा",
  "Ultimate Bundle": "अल्टिमेट बंडल",
  "Complete business learning pathway All core modules together": "संपूर्ण व्यवसाय शिक्षण मार्ग सर्व मुख्य मॉड्यूल एकत्र",
  "Integrates Business 1.0, Sales & Marketing and more": "बिझनेस 1.0, सेल्स अ‍ॅण्ड मार्केटिंग आणि बरेच काही एकत्र",
  "Structured progression from startup basics to growth": "स्टार्टअप पासून वाढीपर्यंत संरचित प्रगती",
  "Best value path for serious business learners": "गंभीर व्यवसाय शिकणाऱ्यांसाठी सर्वोत्तम मूल्याचा मार्ग",
  "Business Canvas": "बिझनेस कॅनव्हास",
  "Design your business model with clarity Turn your idea into a structured plan":
    "तुमचे व्यवसाय मॉडेल स्पष्टतेने डिझाइन करा तुमच्या कल्पनेला संरचित योजनेत बदला",
  "Define your customer, value proposition & revenue streams": "तुमचे ग्राहक, मूल्य प्रस्ताव आणि महसूल प्रवाह परिभाषित करा",
  "Build a clear business model before execution": "अंमलबजावणीपूर्वी एक स्पष्ट व्यवसाय मॉडेल तयार करा",
  "Validate your idea with a practical 9-step framework": "तुमच्या कल्पनेला व्यावहारिक 9-चरण फ्रेमवर्कसह प्रमाणित करा",
  "LinkedIn Growth": "लिंक्डइन ग्रोथ",
  "Build a powerful personal brand and generate consistent B2B leads": "बळकट वैयक्तिक ब्रँड तयार करा आणि सातत्यपूर्ण B2B लीड्स मिळवा",
  "Profile optimization for maximum visibility and authority": "सर्वाधिक दृश्यता आणि प्राधिकरणासाठी प्रोफाइल ऑप्टिमायझेशन",
  "Content strategies that drive engagement and inbound leads": "सहभाग आणि इनबाउंड लीड्स वाढवणाऱ्या कंटेंट धोरणे",
  "Network growth and relationship building frameworks": "नेटवर्क वाढ आणि संबंध-निर्माण फ्रेमवर्क",
  "View Course Details": "अभ्यासक्रम तपशील पहा",
  "What You'll Learn": "तुम्ही काय शिकाल",
  Previous: "मागील",
  Next: "पुढील",
  "More Courses": "अधिक अभ्यासक्रम",
  "Close course": "अभ्यासक्रम बंद करा",

  /* ---------- audience ---------- */
  "3 Pathways": "3 मार्ग",
  "Who I Work With": "मी कोणासोबत काम करतो",
  "From aspiring entrepreneurs to established institutions, I provide structured pathways for sustainable growth and success.":
    "उत्साही उद्योजकांपासून स्थापित संस्थांपर्यंत मी शाश्वत वाढीसाठी संरचित मार्ग पुरवतो.",
  Individuals: "व्यक्ती",
  Businesses: "व्यवसाय",
  Ecosystems: "परिसंस्था",
  Pathway: "मार्ग",
  "Students, Aspiring Entrepreneurs & Startups": "विद्यार्थी, उत्साही उद्योजक आणि स्टार्टअप्स",
  "Start Right, Before You Spend": "सुरुवात योग्य करा, खर्च करण्याआधी",
  "Test the idea, talk to real customers and plan the money before you leave a job or take a loan": "नोकरी सोडण्याआधी किंवा कर्ज घेण्याआधी कल्पना तपासा, खऱ्या ग्राहकांशी बोला आणि पैशाचं नियोजन करा",
  "Small Business Owners & Entrepreneurs": "लहान व्यवसाय मालक आणि उद्योजक",
  "Get Past the Same Turnover": "त्याच उलाढालीच्या पुढे जा",
  "Fix the cash, the follow-ups and the team, so the business can run a day without you": "पैसा, फॉलो-अप आणि टीम नीट करा, म्हणजे व्यवसाय एक दिवस तुमच्याशिवायही चालेल",
  "Institutions, Academia & Ecosystem Partners": "संस्था, शिक्षणजगत आणि परिसंस्था भागीदार",
  "Teach Business to Your Students": "तुमच्या विद्यार्थ्यांना व्यवसाय शिकवा",
  "Entrepreneurship programs for colleges and organisations, built on the Sagar Babar course": "महाविद्यालये आणि संस्थांसाठी सागर बाबर कोर्सवर आधारित उद्योजकता कार्यक्रम",
  Approach: "दृष्टिकोन",
  "Hover to see the approach": "दृष्टिकोन पाहण्यासाठी होवर करा",
  "Tap to see the approach": "दृष्टिकोन पाहण्यासाठी टॅप करा",
  "Growth Community": "ग्रोथ कम्युनिटी",

  /* ---------- reviews ---------- */
  "Rated by learners": "शिकणाऱ्यांचे मत",
  "What Learners Say": "शिकणाऱ्यांनी काय म्हणतात",
  "Real experiences from entrepreneurs who transformed their businesses through structured learning":
    "संरचित शिक्षणाद्वारे आपला व्यवसाय बदलणाऱ्या उद्योजकांचे खरे अनुभव",
  "Rated 5 out of 5": "5 पैकी 5 रेटिंग",

  /* ---------- reviews ---------- */
  "Rishikesh Mane": "ऋषिकेश माने",
  Pune: "पुणे",
  "HR Consultancy": "एचआर कन्सल्टन्सी",
  "Sagar Sir's course provided clear guidance for my HR consultancy. The Marathi content made it easy to understand business problems and solutions. It gave me a clear vision for growth, this isn't just teaching, it's real guidance.":
    "सागर यांच्या अभ्यासक्रमाने माझ्या एचआर कन्सल्टन्सीसाठी स्पष्ट मार्गदर्शन मिळाले. मराठी मजकूरामुळे व्यवसायातील समस्या आणि उपाय समजणे सोपे झाले. वाढीसाठी स्पष्ट दृष्टी मिळाली हे केवळ शिकवणे नाही, तर खरे मार्गदर्शन आहे.",
  "Rohan Deshmukh": "रोहन देशमुख",
  Mumbai: "मुंबई",
  "Digital Marketing Agency": "डिजिटल मार्केटिंग एजन्सी",
  "The strategies shared in this course are practical and result-oriented. I was struggling to scale my agency, but the frameworks provided by Sagar Sir gave me a new perspective. The Marathi content made it even easier to grasp complex business concepts. Highly recommended for anyone looking to grow their service business!":
    "या अभ्यासक्रमातील धोरणे व्यावहारिक आणि परिणामकारक आहेत. माझी एजन्सी वाढवण्याचा प्रयत्न करताना मी अडचणीत होतो, पण सागर यांनी दिलेल्या फ्रेमवर्कमुळे मला एक नवी दृष्टी मिळाली. मराठी मजकूरामुळे क्लिष्ट व्यवसाय संकल्पना समजणे आणखी सोपे झाले. सेवा व्यवसाय वाढवू इच्छिणाऱ्या प्रत्येकासाठी खूप शिफारस करतो!",
  "Datta Dhige": "दत्त ढिगे",
  "Chikhli, Buldhana": "चिखली, बुलढाणा",
  "Organic Vegetables": "ऑरगॅनिक भाज्या",
  "I have a business of selling organic vegetables. Sagar Sir's course is simple, practical, and easy to understand in Marathi. The real-life examples made everything clear, and applying this knowledge has directly benefited my business. Highly recommended!":
    "माझा ऑरगॅनिक भाज्यांचा व्यवसाय आहे. सागर यांचा अभ्यासक्रम सोपा, व्यावहारिक आणि मराठीत समजण्यासाठी सोपा आहे. खऱ्या जीवनातील उदाहरणांमुळे प्रत्येक गोष्ट स्पष्ट झाली, आणि हे ज्ञान वापरल्याने माझ्या व्यवसायाला थेट फायदा झाला. खूप शिफारस करतो!",
  "Vanita Kanade": "वनिता कानडे",
  "Kitchen (Home Food Preparation)": "घरगुती खाद्य व्यवसाय",
  "I run a home food business. Even with a Punjabi background, I found Sagar Sir's course detailed and easy to understand. It provided clear mentorship and direction for growing my business. Heartfelt thanks!":
    "मी घरगुती खाद्य व्यवसाय चालवते. पंजाबी पार्श्वभूमी असूनही, सागर यांचा अभ्यासक्रम मला सविस्तर आणि समजण्यासाठी सोपा वाटला. व्यवसाय वाढवण्यासाठी स्पष्ट मार्गदर्शन आणि दिशा मिळाली. मनापासून आभार!",

  /* ---------- final cta + footer ---------- */
  "The Next Episode": "पुढचा भाग",
  "Ideas are common.": "कल्पना सर्वांकडे असतात.",
  "Execution is rare.": "अंमलबजावणी फक्त थोड्यांकडे.",

  /* ---------- shared section labels ---------- */
  About: "बद्दल",
  Expertise: "कुशलता",
  Recognition: "मान्यता",
  "Global Recognition": "जागतिक मान्यता",
  "Featured Framework": "विशेष फ्रेमवर्क",
  "Sagar Babar Course": "सागर बाबर कोर्स",
  "A structured, action-oriented framework that integrates entrepreneurial mindset, business fundamentals, and disciplined execution.":
    "उद्योजकीय मानसिकता, व्यवसायाचा पाया आणि शिस्तबद्ध अंमलबजावणी एकत्र जोडणारा संरचित, कृती-केंद्रित फ्रेमवर्क.",
  "Explore the Course": "अभ्यासक्रम पहा",
  courses: "अभ्यासक्रम",
  Comprehensive: "संपूर्ण",
  Modules: "मॉड्यूल्स",
  "Practical Tools": "व्यावहारिक साधने",
  "Result-Driven": "परिणामकारक",
  "View course": "अभ्यासक्रम पहा",
  Framework: "फ्रेमवर्क",
  Sagar: "सागर",
  Babar: "बाबर",
  "Sagar Babar": "सागर बाबर",
  enrolled: "नोंदणी",
  Talks: "व्याख्याने",
  delivered: "सादर",
  Professional: "व्यावसायिक",
  reach: "पोहोच",
  "Building strong businesses through clarity, discipline, and technology. Empowering entrepreneurs and institutions for sustainable growth.":
    "स्पष्टता, शिस्त आणि तंत्रज्ञानाद्वारे बळकट व्यवसाय उभारणे. उद्योजक आणि संस्थांना शाश्वत वाढीसाठी सक्षम करणे.",
  "BACK TO TOP": "वर परत जा",
  "Quick Links": "झटपट दुवे",
  Blogs: "ब्लॉग",
  Resources: "संसाधने",
  "Privacy Policy": "गोपनीयता धोरण",
  "Terms & Conditions": "अटी आणि शर्ती",
  "All rights reserved.": "सर्व हक्क राखीव.",

  /* ---------- site header + footer ---------- */
  "Programs": "प्रोग्राम्स",
  "Learn": "शिका",
  "Free Tools": "मोफत साधने",
  "Podcast": "पॉडकास्ट",
  "Apply for Mentorship": "मार्गदर्शनासाठी अर्ज करा",
  "Grow faster": "वेगाने वाढा",
  "Not sure?": "खात्री नाही?",
  "Business coaching": "बिझनेस कोचिंग",
  "By topic": "विषयानुसार",
  "By stage": "टप्प्यानुसार",
  "Explore": "शोधा",
  "Tools": "साधने",
  "Downloads & guides": "डाउनलोड आणि मार्गदर्शक",
  "Work with Sagar": "सागर यांच्यासोबत काम करा",
  "Read & watch": "वाचा आणि पाहा",
  "Free Resources": "मोफत संसाधने",
  "Company": "आमच्याबद्दल",
  "Legal": "कायदेशीर",
  "Connect": "संपर्कात राहा",
  "Join the free WhatsApp Growth Community": "मोफत व्हॉट्सॲप ग्रोथ कम्युनिटीमध्ये सामील व्हा",
  "Already enrolled? Access your courses": "आधीच नोंदणी केली आहे? तुमचे अभ्यासक्रम पहा",
  "Learn to start and grow a business in simple Marathi. Courses, a 6-month mentorship and free tools from business coach Sagar Babar.": "सोप्या मराठीत व्यवसाय सुरू करायला आणि वाढवायला शिका. बिझनेस कोच सागर बाबर यांचे अभ्यासक्रम, ६ महिन्यांचे मार्गदर्शन आणि मोफत साधने.",
  "Course titles such as “Zero to ₹2 Crore” describe a learning goal, not a promised result. Business outcomes depend on your own effort, market and decisions. Information on government schemes can change, so always confirm it on the official portal.": "“Zero to ₹2 Crore” सारखी अभ्यासक्रमांची नावे शिकण्याचे ध्येय सांगतात, निकालाची हमी नाहीत. व्यवसायाचे परिणाम तुमची मेहनत, बाजार आणि निर्णयांवर अवलंबून असतात. सरकारी योजनांची माहिती बदलू शकते, त्यामुळे ती नेहमी अधिकृत पोर्टलवर तपासा.",
  "Sitemap": "साइटमॅप",
  "AI Policy": "AI धोरण",
  "5,000+ learners mentored": "५,०००+ जणांना मार्गदर्शन",

  /* ---------- hero ---------- */
  "Sagar Babar, Marathi Business Coach": "सागर बाबर, मराठी बिझनेस कोच",
  "Start with Business 1.0 (₹999)": "Business 1.0 पासून सुरुवात करा (₹999)",
  "Learners mentored": "जणांना मार्गदर्शन",
  "On Instagram": "इंस्टाग्रामवर",
  "6-Month Mentorship": "६ महिन्यांचे मार्गदर्शन",
};

const dictionaries: Record<Lang, Record<string, string>> = { en, mr };

type LanguageContextValue = { lang: Lang; setLang: (lang: Lang) => void; t: (key: string) => string };

const LanguageContext = createContext<LanguageContextValue | null>(null);

const langListeners = new Set<() => void>();

function subscribeLang(listener: () => void) {
  langListeners.add(listener);
  return () => langListeners.delete(listener);
}

function readClientLang(): Lang {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "en" || saved === "mr") return saved;
  return (navigator.language || "").toLowerCase().startsWith("mr") ? "mr" : "en";
}

function writeLang(lang: Lang) {
  window.localStorage.setItem(STORAGE_KEY, lang);
  langListeners.forEach((listener) => listener());
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const effective = useSyncExternalStore(subscribeLang, readClientLang, () => "en" as Lang);
  const setLang = useCallback((lang: Lang) => writeLang(lang), []);

  useEffect(() => {
    document.documentElement.lang = effective;
  }, [effective]);

  const t = useCallback((key: string) => dictionaries[effective][key] ?? dictionaries.en[key] ?? key, [effective]);
  const value = useMemo(() => ({ lang: effective, setLang, t }), [effective, setLang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (ctx) return ctx;
  return { lang: "en", setLang: () => {}, t: (key) => dictionaries.en[key] ?? key };
}
