window.portfolioData = {
    // 中文数据
    zh: {
        personal: {
            name: "张祉燚",
            title: "边缘 AI 工程师",
            bio: "我目前在日本阿自倍尔株式会社担任Edge AI 工程师，专注于在边缘设备上部署和优化人工智能算法，涉及人体姿态估计、机器人技术、异常检测（基于图像与时间序列传感器数据）及嵌入式智能系统。我具备强化学习、模仿学习、模型加速以及基于 ROS2 和 Isaac Sim 的仿真到现实部署经验。我致力于连接人工智能算法与真实工业应用，开发高效、可靠且可部署的智能系统。",
            avatar: "images/avatar.jpeg",
            email: "zhiyizhang1999@outlook.com",
            github: "https://github.com/zhiyiZhang1999",
            linkedin: "www.linkedin.com/in/zhiyi-zhang-464780279"
        },
        education: [
            {
                degree: "电子信息硕士(Multimodal AI, Computer Animation, Computer Graphics)",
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
            },

        ],
        thesis: {
            title: "基于多模态情感识别的角色面部动画驱动系统",
            year: "2024.03",
            description: [
                "融合视频与音频中的内容和情感信息，通过特征解耦与基于Transformer的跨模态后期融合预测BLENDSHAPE参数，驱动角色面部动画。",
                "在RAVDESS数据集上，情感分类准确率从EMOCA的52%提升至57%；唇读字符错误率（CER）从MeshTalk的85.7降低至69.9。",
                "进一步验证了动画在采用兼容BlendShape定义的不同角色间的迁移效果。"
            ]
        },
        experience: [
            {
                role: "Edge AI / Physical AI 工程师",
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
                title: "工业异常检测模型开发",
                year: "2026.01 - 至今",
                description: [
                    "使用时序传感器数据开发轻量级异常检测模型。",
                    "在小数据集上，相比之前的算法，NG样本的召回率提高了9.1个百分点，精确率提高了1.2个百分点。",
                    "优化模型，实现仅使用CPU的边缘设备上的高效推理。",
                ]
            },
            {
                title: "Physical AI的验证、开发与部署",
                year: "2025.04 - 至今",
                description: [
                    "基于 Isaac Sim、Isaac Lab 和 ROS2 进行模仿学习与强化学习模型的训练与验证。",
                    "构建模仿学习用的数据集，在电子元件分拣任务中实现 95% 的成功率。",
                    "将强化学习结果迁移到机械臂上进行验证，针对现实世界与仿真环境的差异进行了优化。",
                ]
            },
            {
                title: "IoT系统SUCS Prototype硬件开发",
                year: "2025.04 - 2025.11",
                description: [
                    "按照 SUCS设计手册进行数字电路设计。（关于 SUCS：https://www.jisedaisensor.org/sucs/）",
                    "开发Prototype并部署至公司内部生产工程，实现生产流程可视化。"
                ]
            },
            {
                title: "人体感知系统开发",
                year: "2024.12 - 2025.11",
                description: [
                    "使用RGB相机进行3D人体姿态估计，并利用姿态数据计算的运动量和追踪数据来进行空调温度的实时调节。",
                    "构建用于姿态检测的定制数据集。",
                    "通过TensorRT优化将推理速度提升66.6%，在一台Jetson AGX Orin连接两台相机的情况下实现了每台相机10FPS的检测速度。",
                    "与基于 YOLO 的方案相比，误检率降低 12.9%。",
                    "实现与阿自倍尔的建筑智能系统 savic-net 自动控制系统的集成，并在阿自倍尔藤泽技术中心成功部署并验证系统。"
                ]
            }
        ],
        skills: {
            languages: ["日语", "英语", "中文"],
            programming: ["Python", "C#", "嵌入式 C"],
            frameworks: ["PyTorch", "TensorFlow", "ONNX Runtime", "TensorRT"],
            robotics: ["ROS2", "NVIDIA Isaac Sim, Isaac Lab"],
            tools: ["Linux", "Git"],
            hardware: ["数字电路设计", "嵌入式系统", "NVIDIA Jetson"]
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
                description: "805 / 990"
            },
            {
                title: "JLPT N1",
                organization: "日本国际交流基金会",
                year: "2026.07",
                description: "163 / 180"
            }
        ],
        researchInterests: [
            "边缘 AI、工业 AI",
            "具身智能（Physical AI）、机器人学习（强化学习、模仿学习）",
            "模型优化、TensorRT 加速",
            "3D 与 2D 人体及人脸姿态估计",
            "异常检测"
        ],
        personalInterests: ["音乐", "吉他", "贝斯", "胶卷相机"]
    },

    // 英文数据
    en: {
        personal: {
            name: "Zhiyi Zhang",
            title: "Edge AI Engineer",
            bio: "I am currently working as an Edge AI Engineer at Azbil Corporation in Japan. My work focuses on deploying and optimizing AI algorithms on edge devices, including human pose estimation, robotics, anomaly detection based on image and time-series sensor data, and embedded intelligence systems. I have experience in reinforcement learning, imitation learning, model acceleration, and sim2real deployment using ROS2 and Isaac Sim. My goal is to bridge AI algorithms and real-world industrial applications by developing efficient, reliable, and deployable intelligent systems.",
            avatar: "images/avatar.jpeg",
            email: "zhiyizhang1999@outlook.com",
            github: "https://github.com/zhiyiZhang1999",
            linkedin: "www.linkedin.com/in/zhiyi-zhang-464780279"
        },
        education: [
            {
                degree: "Master of Electronic Information (Multimodal AI, Computer Animation, Computer Graphics)",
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
                degree: "Dual Degree in Japanese",
                institution: "Jilin University",
                year: "2019.09 - 2021.06",
                description: ""
            },
        ],
        thesis: {
            title: "Character Facial Animation Driving System Based on Multimodal Emotion Recognition",
            year: "2024.03",
            description: [
                "Combines visual and audio content and emotion features, using feature disentanglement and Transformer-based cross-modal late fusion to predict BLENDSHAPE parameters for facial animation.",
                "On the RAVDESS dataset, emotion classification accuracy increased from EMOCA's 52% to 57%. Character Error Rate (CER) decreased from MeshTalk's 85.7 to 69.9.",
                "Further validates animation transfer across characters with compatible BlendShape definitions."
            ]
        },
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
                title: "Industrial Anomaly Detection Model Development",
                year: "2026.01 - Present",
                description: [
                    "Developed a lightweight anomaly detection model using time-series sensor data.",
                    "Improved recall and precision for NG samples by 9.1 and 1.2 percentage points, respectively, over the previous algorithm on a small dataset.",
                    "Optimized the model for efficient inference on CPU-only edge devices."
                ]
            },

            {
                title: "Validation, Development, and Deployment of Physical AI",
                year: "2025.04 - Present",
                description: [
                    "Trained and validated imitation and reinforcement learning models using Isaac Sim, Isaac Lab, and ROS2.",
                    "Built an imitation-learning dataset and achieved a 95% success rate in electronic component sorting.",
                    "Transferred reinforcement-learning results to a robotic arm for validation and optimized for sim2real differences."
                ]
            },
            {
                title: "SUCS IoT Sensing Framework Prototype Hardware Development",
                year: "2025.04 - 2025.11",
                description: [
                    "Designed digital circuits in compliance with SUCS guidelines. (About SUCS: https://www.jisedaisensor.org/sucs/)",
                    "Developed a prototype and deployed it on an internal production line, enabling process visualization."
                ]
            },
            {
                title: "Human Sensing System Development",
                year: "2024.12 - 2025.11",
                description: [
                    "Used an RGB camera to perform 3D human pose estimation and used activity levels and tracking data calculated from pose data to adjust HVAC temperature in real-time.",
                    "Built a custom dataset for pose detection.",
                    "Accelerated inference by 66.6% through TensorRT optimization and achieved 10 FPS per camera with two cameras connected to a single Jetson AGX Orin.",
                    "Reduced the false positive rate by 12.9% compared with YOLO-based solutions.",
                    "Integrated with azbil building automation system savic-net and deployed and validated the system at Azbil Fujisawa Technology Center."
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
                "NVIDIA Isaac Sim, Isaac Lab"
            ],

            tools: [
                "Linux",
                "Git"
            ],

            hardware: [
                "Digital Circuit Design",
                "Embedded Systems",
                "NVIDIA Jetson"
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
                description: "805 / 990"
            },
            {
                title: "JLPT N1",
                organization: "Japan Foundation",
                year: "2026.07",
                description: "163 / 180"
            }
        ],
        researchInterests: [
            "Edge AI, Industrial AI",
            "Physical AI, Robot Learning (Reinforcement Learning, Imitation Learning)",
            "Model Optimization, TensorRT Acceleration",
            "3D and 2D Human Pose and Face Estimation",
            "Anomaly Detection"
        ],
        personalInterests: ["Music", "Guitar", "Bass", "Film Camera"]
    },
    ja: {
        personal: {
            name: "チョウ シイツ",
            title: "エッジAIエンジニア",
            bio: "現在、日本のアズビル株式会社でエッジAIエンジニアとして勤務しています。エッジデバイス上でAIアルゴリズムを実装・最適化しており、人体姿勢推定、ロボティクス、画像および時系列センサーデータに基づく異常検知、組込み知能システムに取り組んでいます。強化学習、模倣学習、モデル高速化に加え、ROS2とIsaac Simを用いたシミュレーションから実機への展開経験があります。効率的で信頼性が高く、実運用可能な知能システムの開発を通じ、AIアルゴリズムと現実の産業応用をつなぐことを目指しています。",
            avatar: "images/avatar.jpeg",
            email: "zhiyizhang1999@outlook.com",
            github: "https://github.com/zhiyiZhang1999",
            linkedin: "www.linkedin.com/in/zhiyi-zhang-464780279"
        },
        education: [
            {
                degree: "電子情報修士（マルチモーダルAI、コンピュータアニメーション、コンピュータグラフィックス）",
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
            },

        ],
        thesis: {
            title: "マルチモーダルデータに基づいた感情認識およびキャラクター顔アニメーション駆動システム",
            year: "2024.03",
            description: [
                "映像と音声の内容に基づいて感情情報を抽出し、特徴の分離とTransformerベースのクロスモーダル後期融合によりBLENDSHAPEパラメータを予測して、顔アニメーションを駆動。",
                "RAVDESSデータセットでは、感情分類精度がEMOCAの52%から57%に向上し、文字誤り率（CER）はMeshTalkの85.7から69.9まで低下しました。",
                "さらに、互換性のあるBlendShape定義を持つ異なるキャラクター間でのアニメーション転移も検証。"
            ]
        },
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
                title: "産業用異常検知モデル開発",
                year: "2026.01 - 現在",
                description: [
                    "時系列センサデータを用いた軽量な異常検知モデルを開発。",
                    "小規模データセットで、従来アルゴリズムと比べてNGサンプルの再現率が9.1ポイント、適合率が1.2ポイント向上。",
                    "モデルを最適化し、CPUのみのエッジデバイスで効率的な推論を実現。"
                ]
            },
            {
                title: "フィジカルAIの検証・開発・導入",
                year: "2025.04 - 現在",
                description: [
                    "Isaac Sim、Isaac Lab、ROS2を用いて模倣学習・強化学習モデルを学習・検証。",
                    "模倣学習用データセットを構築し、電子部品の仕分けタスクで成功率95%を達成。",
                    "強化学習の結果をロボットアームに転移して検証し、シミュレーションと実環境の差異に合わせて最適化。"
                ]
            },
            {
                title: "IoTセンシングのフレームワークSUCSプロトタイプのハードウェア開発",
                year: "2025.04 - 2025.11",
                description: [
                    "SUCSのガイドラインに準拠したデジタル回路を設計。(SUCSについて：https://www.jisedaisensor.org/sucs/)",
                    "プロトタイプを開発して社内生産ラインに導入し、工程の可視化を実現。"
                ]
            },
            {
                title: "人センシングシステム開発",
                year: "2024.12 - 2025.11",
                description: [
                    "RGBカメラで3D人体姿勢を推定し、姿勢データから算出した活動量と人の追跡データを用いて空調温度を調整。",
                    "姿勢検出用の独自データセットを構築。",
                    "TensorRTによる最適化で推論速度を66.6%向上し、1台のJetson AGX Orinに2台のカメラを接続した環境で、各カメラ10 FPSを達成。",
                    "YOLOベースの手法と比較して誤検出率を12.9%低減。",
                    "アズビルのビルディングオートメーションシステムsavic-netと連携し、アズビル藤沢テクノセンターで導入・検証。"
                ]
            }
        ],
        skills: {
            languages: ["日本語", "英語", "中国語"],
            programming: ["Python", "C#", "組込みC"],
            frameworks: ["PyTorch", "TensorFlow", "ONNX Runtime", "TensorRT"],
            robotics: ["ROS2", "NVIDIA Isaac Sim, Isaac Lab"],
            tools: ["Linux", "Git", "画像処理"],
            hardware: ["デジタル回路設計", "組込みシステム", "NVIDIA Jetson"]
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
                description: "805 / 990"
            },
            {
                title: "日本語能力試験 N1",
                organization: "国際交流基金",
                year: "2026.07",
                description: "163 / 180"
            }
        ],
        researchInterests: [
            "エッジAI・産業用AI",
            "フィジカルAI・ロボット学習（強化学習・模倣学習）",
            "モデル最適化・TensorRT高速化",
            "3D・2D人体および顔の姿勢推定",
            "異常検知"
        ],
        personalInterests: ["音楽", "ギター", "ベース", "フィルムカメラ"]
    },

    // 静态多语言配置 (UI文字)
    i18n: {
        zh: {
            nav_about: "About Me",
            nav_education: "教育背景",
            nav_thesis: "硕士论文",
            nav_experience: "工作经历",
            nav_projects: "项目经历",
            nav_skills: "专业技能",
            nav_certifications: "证书",
            nav_interests: "研究兴趣",
            nav_personal_interests: "个人兴趣",
            title_education: "教育背景",
            title_thesis: "硕士论文",
            title_experience: "工作经历",
            title_projects: "项目经历",
            title_skills: "专业技能",
            title_certifications: "证书",
            title_interests: "研究兴趣",
            title_personal_interests: "个人兴趣"
        },
        ja: {
            nav_about: "プロフィール",
            nav_education: "学歴",
            nav_thesis: "修士論文",
            nav_experience: "職務経歴",
            nav_projects: "プロジェクト",
            nav_skills: "スキル",
            nav_certifications: "資格",
            nav_interests: "研究分野",
            nav_personal_interests: "趣味",
            title_education: "学歴",
            title_thesis: "修士論文",
            title_experience: "職務経歴",
            title_projects: "プロジェクト",
            title_skills: "スキル",
            title_certifications: "資格",
            title_interests: "興味分野",
            title_personal_interests: "趣味"
        },
        en: {
            nav_about: "About",
            nav_education: "Education",
            nav_thesis: "Thesis",
            nav_experience: "Work",
            nav_projects: "Projects",
            nav_skills: "Skills",
            nav_certifications: "Certs",
            nav_interests: "Research",
            nav_personal_interests: "Interests",
            title_education: "Education",
            title_thesis: "Master's Thesis",
            title_experience: "Experience",
            title_projects: "Projects",
            title_skills: "Skills",
            title_certifications: "Certifications",
            title_interests: "Research Interests",
            title_personal_interests: "Personal Interests"
        }
    }
};