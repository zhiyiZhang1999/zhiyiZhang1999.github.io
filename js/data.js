window.portfolioData = {
    // 中文数据
    zh: {
        personal: {
            name: "张祉燚",
            title: "边缘 AI 工程师",
            bio: "我目前在日本阿自倍尔株式会社担任边缘 AI 工程师，专注于在边缘设备上部署和优化人工智能算法，涉及人体姿态估计、机器人技术、异常检测（基于图像与时间序列传感器数据）及嵌入式智能系统。我具备强化学习、模仿学习、模型加速以及基于 ROS2 和 Isaac Sim 的仿真到现实部署经验。我致力于连接人工智能算法与真实工业应用，开发高效、可靠且可部署的智能系统。",
            avatar: "images/avatar.jpeg",
            email: "zhiyizhang1999@outlook.com",
            github: "https://zhiyizhang.github.io/",
            linkedin: "www.linkedin.com/in/zhiyi-zhang-464780279"
        },
        education: [
            {
                degree: "电子信息硕士",
                institution: "上海交通大学",
                year: "2021.09 - 2024.03",
                description: ""
            },
            {
                degree: "电子信息工程学士",
                institution: "吉林大学",
                year: "2017.09 - 2021.06",
                description: ""
            },
            {
                degree: "日语双学位",
                institution: "吉林大学",
                year: "2019.09 - 2021.06",
                description: ""
            }
        ],
        experience: [
            {
                role: "边缘 AI / 具身智能工程师",
                company: "阿自倍尔株式会社",
                year: "2024.04 - 至今",
                achievements: [
                    "开发面向边缘设备和工业智能系统的人工智能算法。",
                    "为低成本机器人平台设计并部署强化学习与模仿学习方案。",
                    "开展工业数据分析与异常检测项目。",
                    "针对资源受限硬件优化深度学习模型，实现实时推理。"
                ]
            }
        ],
        projects: [
            {
                title: "人体感知系统开发",
                year: "2024.12 - 2025.11",
                description: [
                    "构建用于姿态检测的定制数据集。",
                    "通过 TensorRT 优化将推理速度提升 66.6%。",
                    "与基于 YOLO 的方案相比，误检率降低 12.9%。",
                    "在阿自倍尔藤泽技术中心成功部署并验证系统。",
                    "实现与 HVAC 自动控制系统的集成。"
                ]
            },
            {
                title: "低成本机器人 AI 开发",
                year: "2025.04 - 至今",
                description: [
                    "基于 Isaac Sim、Isaac Lab 和 ROS2 开发模仿学习与强化学习流程。",
                    "在电子元件分拣任务中实现 95% 的成功率。",
                    "针对机器人操作任务开展仿真到现实迁移。",
                    "成功将训练得到的策略部署至真实机器人系统。"
                ]
            },
            {
                title: "工业异常检测",
                year: "2026.01 - 至今",
                description: [
                    "基于压铸制造数据开发轻量级异常检测模型。",
                    "针对边缘设备部署优化模型。",
                    "分析模型输出特征与制造流程之间的关联。"
                ]
            }
        ],
        skills: {
            languages: ["日语", "英语", "中文"],
            programming: ["Python", "C#", "嵌入式 C"],
            frameworks: ["PyTorch", "TensorFlow", "ONNX Runtime", "TensorRT"],
            robotics: ["ROS2", "Isaac Sim", "Isaac Lab"],
            tools: ["Linux", "Git", "图像处理"],
            hardware: ["数字电路设计", "嵌入式系统"]
        },
        certifications: [
            {
                title: "基本信息技术工程师",
                organization: "日本信息处理推进机构（IPA）",
                year: "2026.02"
            },
            {
                title: "TOEIC",
                organization: "ETS",
                year: "2024.09",
                description: "805 / 1000"
            },
            {
                title: "JLPT N1",
                organization: "日本国际交流基金会",
                year: "2026.07",
                description: "163 / 180"
            }
        ],
        researchInterests: ["边缘人工智能", "机器人学习", "强化学习", "模仿学习", "具身智能", "人体/人脸姿态估计", "模型优化", "TensorRT 加速", "工业人工智能", "异常检测"]
    },

    // 英文数据
    en: {
        personal: {
            name: "Zhiyi Zhang",
            title: "Edge AI Engineer",
            bio: "I am currently working as an Edge AI Engineer at Azbil Corporation in Japan. My work focuses on deploying and optimizing AI algorithms on edge devices, including human pose estimation, robotics, anomaly detection based on image and time-series sensor data, and embedded intelligence systems. I have experience in reinforcement learning, imitation learning, model acceleration, and sim-to-real deployment using ROS2 and Isaac Sim. My goal is to bridge AI algorithms and real-world industrial applications by developing efficient, reliable, and deployable intelligent systems.",
            avatar: "images/avatar.jpeg",
            email: "zhiyizhang1999@outlook.com",
            github: "https://zhiyizhang.github.io/",
            linkedin: "www.linkedin.com/in/zhiyi-zhang-464780279"
        },
        education: [
            {
                degree: "Master of Electronic Information",
                institution: "Shanghai Jiao Tong University",
                year: "2021.09 - 2024.03",
                description: ""
            },
            {
                degree: "Bachelor of Electronic Information Engineering",
                institution: "Jilin University",
                year: "2017.09 - 2021.06",
                description: ""
            },
            {
                degree: "Japanese(Dual Degree)",
                institution: "Jilin University",
                year: "2019.09 - 2021.06",
                description: ""
            }

        ],
        experience: [
            {
                role: "Edge AI, Physical AI Engineer",
                company: "Azbil Corporation",
                year: "2024.04 - Present",
                achievements: [
                    "Develop AI algorithms for edge devices and industrial intelligent systems.",
                    "Design and deploy reinforcement learning and imitation learning solutions for low-cost robotic platforms.",
                    "Conduct industrial data analysis and anomaly detection projects.",
                    "Optimize deep learning models for real-time inference on resource-constrained hardware."
                ]
            }
        ],
        projects: [
            {
                title: "Human Sensing System Development",
                year: "2024.12 - 2025.11",
                description: [
                    "Built a custom dataset for pose detection.",
                    "Accelerated inference speed by 66.6% through TensorRT optimization.",
                    "Reduced false detection rate by 12.9% compared with YOLO-based solutions.",
                    "Successfully deployed and validated the system at Azbil Fujisawa Technology Center.",
                    "Implemented automated HVAC control integration."
                ]
            },

            {
                title: "Low-Cost Robot AI Development",
                year: "2025.04 - Present",
                description: [
                    "Developed imitation learning and reinforcement learning pipelines using Isaac Sim, Isaac Lab, and ROS2.",
                    "Achieved 95% success rate in electronic component sorting.",
                    "Performed sim-to-real transfer for robot manipulation tasks.",
                    "Successfully deployed trained policies on real robot systems."
                ]
            },

            {
                title: "Industrial Anomaly Detection",
                year: "2026.01 - Present",
                description: [
                    "Developed lightweight anomaly detection models on die-casting manufacturing data.",
                    "Optimized models for edge deployment.",
                    "Analyzed feature relationships between model outputs and manufacturing processes."
                ]
            }
        ],
        skills: {
            languages: [
                "Japanese",
                "English",
                "Chinese"
            ],

            programming: [
                "Python",
                "C#",
                "Embedded C"
            ],

            frameworks: [
                "PyTorch",
                "TensorFlow",
                "ONNX Runtime",
                "TensorRT"
            ],

            robotics: [
                "ROS2",
                "Isaac Sim",
                "Isaac Lab"
            ],

            tools: [
                "Linux",
                "Git",
                "Image Processing"
            ],

            hardware: [
                "Digital Circuit Design",
                "Embedded Systems"
            ]
        },
        certifications: [
            {
                title: "Fundamental Information Technology Engineer",
                organization: "IPA Japan",
                year: "2026.02"
            },
            {
                title: "TOEIC",
                organization: "ETS",
                year: "2024.09",
                description: "805 / 1000"
            },
            {
                title: "JLPT N1",
                organization: "Japan Foundation",
                year: "2026.07",
                description: "163 / 180"
            }
        ],
        researchInterests: [
            "Edge AI",
            "Robot Learning",
            "Reinforcement Learning",
            "Imitation Learning",
            "Embodied Intelligence",
            "Human Pose/Face Estimation",
            "Model Optimization",
            "TensorRT Acceleration",
            "Industrial AI",
            "Anomaly Detection"
        ]
    },
    ja: {
        personal: {
            name: "Zhiyi Zhang",
            title: "エッジAIエンジニア",
            bio: "現在、日本のアズビル株式会社でエッジAIエンジニアとして勤務しています。エッジデバイス上でAIアルゴリズムを実装・最適化しており、人体姿勢推定、ロボティクス、画像および時系列センサーデータに基づく異常検知、組込み知能システムに取り組んでいます。強化学習、模倣学習、モデル高速化に加え、ROS2とIsaac Simを用いたシミュレーションから実機への展開経験があります。効率的で信頼性が高く、実運用可能な知能システムの開発を通じ、AIアルゴリズムと現実の産業応用をつなぐことを目指しています。",
            avatar: "images/avatar.jpeg",
            email: "zhiyizhang1999@outlook.com",
            github: "https://zhiyizhang.github.io/",
            linkedin: "www.linkedin.com/in/zhiyi-zhang-464780279"
        },
        education: [
            {
                degree: "電子情報修士",
                institution: "上海交通大学",
                year: "2021.09 - 2024.03",
                description: ""
            },
            {
                degree: "電子情報工学学士",
                institution: "吉林大学",
                year: "2017.09 - 2021.06",
                description: ""
            },
            {
                degree: "日本語ダブルディグリー",
                institution: "吉林大学",
                year: "2019.09 - 2021.06",
                description: ""
            }
        ],
        experience: [
            {
                role: "エッジAI・フィジカルAIエンジニア",
                company: "アズビル株式会社",
                year: "2024.04 - 現在",
                achievements: [
                    "エッジデバイスおよび産業用インテリジェントシステム向けのAIアルゴリズムを開発。",
                    "低コストロボット向けの強化学習・模倣学習ソリューションを設計・導入。",
                    "産業データ分析および異常検知プロジェクトを推進。",
                    "リソース制約のあるハードウェア向けに深層学習モデルを最適化し、リアルタイム推論を実現。"
                ]
            }
        ],
        projects: [
            {
                title: "人体センシングシステムの開発",
                year: "2024.12 - 2025.11",
                description: [
                    "姿勢検出用の独自データセットを構築。",
                    "TensorRTによる最適化で推論速度を66.6%向上。",
                    "YOLOベースの手法と比較して誤検出率を12.9%低減。",
                    "アズビル藤沢テクノセンターにシステムを導入し、検証を完了。",
                    "HVAC自動制御との連携を実装。"
                ]
            },
            {
                title: "低コストロボットAIの開発",
                year: "2025.04 - 現在",
                description: [
                    "Isaac Sim、Isaac Lab、ROS2を用いた模倣学習・強化学習パイプラインを開発。",
                    "電子部品の仕分けタスクで成功率95%を達成。",
                    "ロボット操作タスクにおけるSim-to-Real転移を実施。",
                    "学習済みポリシーを実機ロボットシステムに導入。"
                ]
            },
            {
                title: "産業用異常検知",
                year: "2026.01 - 現在",
                description: [
                    "ダイカスト製造データを用いた軽量な異常検知モデルを開発。",
                    "エッジデバイスへの導入に向けてモデルを最適化。",
                    "モデル出力の特徴と製造工程の関係を分析。"
                ]
            }
        ],
        skills: {
            languages: ["日本語", "英語", "中国語"],
            programming: ["Python", "C#", "組込みC"],
            frameworks: ["PyTorch", "TensorFlow", "ONNX Runtime", "TensorRT"],
            robotics: ["ROS2", "Isaac Sim", "Isaac Lab"],
            tools: ["Linux", "Git", "画像処理"],
            hardware: ["デジタル回路設計", "組込みシステム"]
        },
        certifications: [
            {
                title: "基本情報技術者",
                organization: "情報処理推進機構（IPA）",
                year: "2026.02"
            },
            {
                title: "TOEIC",
                organization: "ETS",
                year: "2024.09",
                description: "805 / 1000"
            },
            {
                title: "日本語能力試験 N1",
                organization: "国際交流基金",
                year: "2026.07",
                description: "163 / 180"
            }
        ],
        researchInterests: ["エッジAI", "ロボット学習", "強化学習", "模倣学習", "身体性知能", "人体・顔の姿勢推定", "モデル最適化", "TensorRT高速化", "産業AI", "異常検知"]
    },

    // 静态多语言配置 (UI文字)
    i18n: {
        zh: {
            nav_about: "关于我",
            nav_education: "教育背景",
            nav_experience: "工作经历",
            nav_projects: "项目经历",
            nav_skills: "专业技能",
            nav_certifications: "证书",
            nav_interests: "研究兴趣",
            title_education: "教育背景",
            title_experience: "工作经历",
            title_projects: "项目经历",
            title_skills: "专业技能",
            title_certifications: "证书",
            title_interests: "研究兴趣"
        },
        ja: {
            nav_about: "プロフィール",
            nav_education: "学歴",
            nav_experience: "職務経歴",
            nav_projects: "プロジェクト",
            nav_skills: "スキル",
            nav_certifications: "資格",
            nav_interests: "研究分野",
            title_education: "学歴",
            title_experience: "職務経歴",
            title_projects: "プロジェクト",
            title_skills: "スキル",
            title_certifications: "資格",
            title_interests: "研究分野"
        },
        en: {
            nav_about: "About Me",
            nav_education: "Education",
            nav_experience: "Experience",
            nav_projects: "Projects",
            nav_skills: "Skills",
            nav_certifications: "Certifications",
            nav_interests: "Research",
            title_education: "Education",
            title_experience: "Experience",
            title_projects: "Projects",
            title_skills: "Skills",
            title_certifications: "Certifications",
            title_interests: "Research Interests"
        }
    }
};