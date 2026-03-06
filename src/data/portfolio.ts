export const portfolioData = {
    person: {
        name: "Dr. Nalaka Lankasena",
        title: "Senior Lecturer (Grade I)",
        initials: "NL",
        email: "nalaka@sjp.ac.lk",
        department: "Department of ICT",
        faculty: "Faculty of Technology",
        university: "University of Sri Jayewardenepura",
        country: "Sri Lanka",
        experience_years: 25,
        publication_count: 10,
        qualification_count: 4,
        international: ["United Kingdom", "Germany", "Japan", "India"],
        bio_short: "Over 25 years of experience in academia, research, and ICT development. Specializing in Human-Computer Interaction, AI-driven health interventions, and IT governance — committed to advancing human well-being through technology.",
        bio_full: [
            "I am a senior academic and researcher at the University of Sri Jayewardenepura, Sri Lanka, with over 25 years of experience in academia, research, and ICT development. I hold a PhD from the University of Colombo, an MSc from the University of Moratuwa, a Postgraduate Diploma, and a BSc from the University of Colombo.",
            "I am also a Chartered Marketer accredited by the Chartered Institute of Marketing (CIM), UK. My research focuses on advancing human well-being through technology. I specialize in Human-Computer Interaction (HCI), assistive technologies, and applying AI in EEG-based meditation analysis, sEMG, robotic arm development, Sinhala character recognition, and air writing systems.",
            "From 2017 to 2023, I served as Senior Lecturer and founding Head of the Department of ICT at the University of Sri Jayewardenepura. Before this, I was Head of ICT at the University Grants Commission from 2000 to 2017. In 2004, I was honored with the ACU Titular Fellowship, enabling advanced studies in the UK and Europe."
        ],
        expertise_tags: [
            "AI & Deep Learning", "HCI", "sEMG", "EEG Analysis",
            "IT Governance", "Blockchain", "Assistive Tech",
            "Robotic Arms", "Pattern Recognition"
        ]
    },

    credentials: [
        { icon: "🎓", degree: "Doctor of Philosophy (PhD)", university: "University of Colombo, Sri Lanka" },
        { icon: "📘", degree: "Master of Science (MSc)", university: "University of Moratuwa, Sri Lanka" },
        { icon: "📜", degree: "Postgraduate Diploma", university: "University of Colombo, Sri Lanka" },
        { icon: "🎖️", degree: "BSc (Information Technology)", university: "University of Colombo, Sri Lanka" },
        { icon: "🏅", degree: "Chartered Marketer (CIM)", university: "Chartered Institute of Marketing, UK" },
        { icon: "🌍", degree: "ACU Titular Fellowship", university: "UK & Europe — 2004" }
    ],

    own_papers: [
        {
            id: 1,
            title: "Development of an Intelligent Fault Diagnosis Tool for iPhone Motherboards: Power Consumption Analysis Using Deep Learning",
            journal: "Deep Learning · Fault Diagnosis",
            year: "2024",
            tags: ["LSTM", "IoT", "iPhone", "Deep Learning"],
            abstract: "This study presents an intelligent microcontroller-based diagnostic tool and application designed to detect faults in iPhone motherboards through power consumption analysis using deep learning techniques.",
            quote: "The LSTM model achieved an accuracy of 99.57% in fault detection, demonstrating its effectiveness in processing power consumption data.",
            views: 3,
            has_download: true,
            link: "#"
        },
        {
            id: 2,
            title: "sEMG-based Hand Gesture Combination Detection via Decision Fusion with CNN/GRU Based Models and Random Forest Classifier",
            journal: "Advances in Artificial Intelligence and Machine Learning",
            year: "2025",
            tags: ["sEMG", "CNN", "GRU", "Random Forest"],
            abstract: "This research investigates the development of predictive models for recognizing dual-hand gesture combinations using surface electromyography signals, combining deep learning and classical ML through decision fusion.",
            quote: null,
            views: 4,
            has_download: true,
            link: "#"
        },
        {
            id: 3,
            title: "Ensuring Citizen Autonomy through Blockchain: A Single Identity Framework with the Right to Control the Availability of Information",
            journal: "Advances in Technology",
            year: "2025",
            tags: ["Blockchain", "Digital Identity", "Privacy"],
            abstract: "Centralized electronic national identity systems have emerged as a popular solution to address inefficiencies of fragmented identity management. This paper proposes a blockchain-based framework empowering citizens with control over their personal data.",
            quote: "Proposed blockchain-based identity system enhances citizen data control, ensuring security and integrity through authorization restrictions for participating organizations.",
            views: 20,
            has_download: true,
            link: "#"
        },
        {
            id: 4,
            title: "Artificial Intelligence for Psychological State Recognition: A Perspective based on Theravada Meditational Practices in Sri Lanka for Health Intervention",
            journal: "Advances in Technology",
            year: "Nov 2021",
            tags: ["AI", "Meditation", "Theravada", "Health"],
            abstract: "Explores AI application to recognize psychological states from Theravada Buddhist meditational practices, offering a novel framework for technology-driven health interventions in Sri Lanka.",
            quote: null,
            views: 0,
            has_download: false,
            link: "#"
        },
        {
            id: 5,
            title: "Application of GA and Mathematical Models for Long Sea Outfall Designing and Concentration Predictions",
            journal: "Environmental IT Systems",
            year: "2003",
            tags: ["Genetic Algorithm", "Mathematical Modeling", "Sea Outfall"],
            abstract: "Applies genetic algorithms and mathematical models to the design of long sea outfall systems, providing predictive analysis of pollutant concentration dispersion in marine environments.",
            quote: null,
            views: 1,
            has_download: false,
            link: "#"
        },
        {
            id: 6,
            title: "Development of a Decision Support System for Long Sea Outfall Designing and Operations",
            journal: "MSc Thesis — University of Moratuwa",
            year: "2000",
            tags: ["DSS", "Sea Outfall", "Environmental"],
            abstract: "Presents a comprehensive Decision Support System (DSS) to facilitate the design and operational management of long sea outfall systems, incorporating hydrodynamic modeling and environmental assessment tools.",
            quote: null,
            views: 32,
            has_download: true,
            link: "#"
        },
        {
            id: 7,
            title: "Development of a Centralized Information System (CIS) for University Network in Sri Lanka (CISnet) for Strengthening Activities of the UGC & Universities",
            journal: "National ICT Systems",
            year: "2005",
            tags: ["CIS", "University Network", "UGC"],
            abstract: "Describes the architecture and development of CISnet, a centralized information system designed to unify and strengthen digital operations across Sri Lanka's university network under the UGC.",
            quote: null,
            views: 0,
            has_download: false,
            link: "#"
        },
        {
            id: 8,
            title: "An IT based Approach to Monitor the Pollutant Concentration in the Sea due to Sea Outfall Discharging: Verification of Sea Outfall System (SOS)",
            journal: "Environmental Informatics",
            year: "2004",
            tags: ["IT Systems", "Sea Outfall", "Monitoring"],
            abstract: "Proposes an IT-based monitoring system to track and verify pollutant concentration levels in coastal waters due to sea outfall discharging, contributing to environmental management and regulatory compliance.",
            quote: null,
            views: 1,
            has_download: false,
            link: "#"
        },
        {
            id: 9,
            title: "Analysis of Suitability of Information Technology Governance Model for Sri Lankan Universities",
            journal: "IT Governance",
            year: "2015",
            tags: ["IT Governance", "Higher Education", "Sri Lanka"],
            abstract: "Evaluates the applicability and effectiveness of existing IT governance frameworks within Sri Lankan higher education, proposing adaptations suited to local organizational and regulatory realities.",
            quote: null,
            views: 0,
            has_download: false,
            link: "#"
        },
        {
            id: 10,
            title: "Effect of Institutional Forces in Information Technology Governance in Universities of Sri Lanka",
            journal: "IT Governance · Institutional Theory",
            year: "2017",
            tags: ["Institutional Forces", "IT Governance", "Universities"],
            abstract: "Investigates coercive, mimetic, and normative institutional forces shaping IT governance practices across Sri Lankan universities, offering insights for policy development and governance reform.",
            quote: null,
            views: 4,
            has_download: false,
            link: "#"
        }
    ],

    guided_papers: [
        {
            id: 1,
            title: "Design and Development of an sEMG-Controlled Robotic Arm for Assistive Applications",
            journal: "AI · Robotics",
            year: "2023",
            tags: ["Robotic Arm", "sEMG", "Assistive Technology"],
            abstract: "Focuses on the development of a robotic arm controlled via surface electromyography signals for assistive technology applications in rehabilitation contexts. Supervised by Dr. Lankasena.",
            level: "MSc Project",
            views: 0,
            has_download: false,
            link: "#"
        },
        {
            id: 2,
            title: "Deep Learning Approach for Sinhala Handwritten Character Recognition Using Convolutional Neural Networks",
            journal: "Pattern Recognition · NLP",
            year: "2022",
            tags: ["Sinhala Script", "CNN", "OCR"],
            abstract: "Exploring convolutional neural networks for recognizing handwritten Sinhala characters, addressing unique script challenges and achieving high accuracy on localized datasets.",
            level: "BSc Final Year",
            views: 0,
            has_download: false,
            link: "#"
        },
        {
            id: 3,
            title: "Real-Time Air Writing Recognition System Using Accelerometer and Gyroscope Sensor Fusion",
            journal: "HCI · Air Writing",
            year: "2022",
            tags: ["Air Writing", "Gesture Recognition", "HCI"],
            abstract: "Development of a real-time air writing recognition system combining inertial measurement units with machine learning, enabling gesture-based text input without physical keyboards.",
            level: "BSc Final Year",
            views: 0,
            has_download: false,
            link: "#"
        },
        {
            id: 4,
            title: "EEG-Based Meditation State Classification Using Machine Learning: A Study on Theravada Practitioners",
            journal: "EEG · Neuroscience",
            year: "2023",
            tags: ["EEG", "Meditation", "Brain-Computer Interface"],
            abstract: "Investigates classification of meditational states in Theravada Buddhist practitioners using EEG signals and machine learning, with applications in mental health monitoring.",
            level: "MSc Project",
            views: 0,
            has_download: false,
            link: "#"
        }
    ],

    experience: [
        {
            period: "2023 — Present",
            role: "Senior Lecturer (Grade I)",
            organisation: "Department of ICT, University of Sri Jayewardenepura",
            description: "Conducting cutting-edge research in AI, HCI, and assistive technologies. Teaching undergraduate and postgraduate courses, supervising student research projects and theses."
        },
        {
            period: "2017 — 2023",
            role: "Senior Lecturer & Founding Head of Department",
            organisation: "Department of ICT, University of Sri Jayewardenepura",
            description: "Established and shaped the Department of ICT from inception — defining academic vision, curriculum design, and research culture. Led faculty development and international collaborations."
        },
        {
            period: "2000 — 2017",
            role: "Head of ICT",
            organisation: "University Grants Commission (UGC), Sri Lanka",
            description: "Led national ICT initiatives across Sri Lanka's university network. Oversaw development of CISnet centralized information system, coordinating digital transformation across all national universities."
        },
        {
            period: "2004",
            role: "ACU Titular Fellow",
            organisation: "Association of Commonwealth Universities · UK & Europe",
            description: "Awarded the prestigious ACU Titular Fellowship enabling advanced studies and collaborative research visits to leading academic institutions in the United Kingdom and mainland Europe."
        }
    ],

    research_interests: [
        "Human-Computer Interaction", "Assistive Technologies",
        "EEG & Meditation AI", "Surface EMG (sEMG)",
        "Robotic Arm Development", "Sinhala Character Recognition",
        "Air Writing Systems", "IT Governance",
        "Strategic Information Systems", "Blockchain Identity",
        "Deep Learning", "Decision Support Systems"
    ]
};
