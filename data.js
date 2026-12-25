// Skills Icons
import clangIcon from "./images/skillsIcon/C_lang.png"
import rosIcon from "./images/skillsIcon/ROS.png"
import openCVIcon from "./images/skillsIcon/OpenCV.png"
import RPIIcon from "./images/skillsIcon/CPU.svg"
import SolidworksIcon from "./images/skillsIcon/CAD.svg"
import codeIcon from "./images/skillsIcon/code.svg"
import isaacsIcon from "./images/skillsIcon/isaacsim.png"
import airplaneIcon from "./images/skillsIcon/airplane.svg"

// Social Icon
import githubIcon from "./images/contactIcon/github.svg"
import linkedinIcon from "./images/contactIcon/linkedin.png"
import googleScholarIcon from "./images/contactIcon/gscholar.png"
import orcidIcon from "./images/contactIcon/orcid.svg"

// Company icon
import TeslaIcon from "./images/company/Tesla.webp"
import NVIDIAIcon from "./images/company/NVIDIA.webp"
import EcobeeIcon from "./images/company/ecobee.webp"
import UwaterlooIcon from "./images/company/Uwaterloo.webp"
import KhazanahIcon from "./images/company/Khazanah.webp"
import FordIcon from "./images/company/Ford.webp"

// Company media
import TeslaImg from "./images/workPhotos/TeslaWork_v2.mp4"
import IsaacSim from "./images/workPhotos/isaac_quadruped.mp4"
import Khazanah from "./images/workPhotos/khazanah.mp4"
import uwaterloo from "./images/workPhotos/uwaterlootaImg.webp"
import ford from "./images/workPhotos/Ford.webp"
import ecobee from "./images/workPhotos/ecobeeProduct.webp"

// School images
import WaterlooLogo from "./images/school/University-of-Waterloo.png"
import AirLabLogo from "./images/school/airlab_logo_extended.jpg"
import StanfordLogo from "./images/school/stanford.webp"
import WaterlooImg from "./images/school/waterloo_eng_img.webp"
import AirLabImg from "./images/school/airlab_img.webp"
import StanfordImg from "./images/school/stanford_img.webp"

export const getText = (textObj, language = "en") => {
  if (typeof textObj === "string") return textObj
  if (textObj && typeof textObj === "object") {
    return (
      textObj[language] ||
      textObj.en ||
      textObj.zh ||
      Object.values(textObj)[0] ||
      ""
    )
  }
  return textObj || ""
}

const siteData = {
  seo: {
    title: {
      en: "Your Name | Your Job Title",
      zh: "你的名字 | 你的职位"
    },
    resumeTitle: {
      en: "Resume | Your Name",
      zh: "简历 | 你的名字"
    },
    notFoundTitle: {
      en: "404: Page Not Found",
      zh: "404: 页面未找到"
    },
    description: {
      en: "Portfolio of Your Name, Your Job Title.",
      zh: "你的名字的个人作品集，你的职位。"
    }
  },

  name: {
    en: "Your Name",
    zh: "你的名字"
  },

  heroEyebrow: {
    en: "Your Job Title · Your School · Your Focus",
    zh: "你的职位 · 你的学校 · 你的方向"
  },

  heroTitle: {
    en: "One sentence about what you build and the kind of work you do.",
    zh: "用一句话介绍你的工作方向。"
  },

  headerParagraph: {
    en: "A short introduction about you goes here.",
    zh: "在这里填写你的简短自我介绍。"
  },

  heroSpecialties: {
    en: [
      "Engineer",
      "Engineer",
      "Engineer",
      "Engineer",
      "Engineer",
      "Engineer",
      "Engineer",
      "Engineer"
    ],
    zh: [
      "工程师",
      "工程师",
      "工程师",
      "工程师",
      "工程师",
      "工程师"
    ]
  },

  nav: {
    home: { en: "Home", zh: "首页" },
    nvidia: { en: "Company", zh: "公司" },
    publications: { en: "Publications", zh: "论文与演讲" },
    work: { en: "Experience", zh: "经历" },
    projects: { en: "Projects", zh: "项目" },
    education: { en: "Education", zh: "教育" },
    contact: { en: "Contact", zh: "联系" },
    resume: { en: "Resume", zh: "简历" },
    skipToContent: { en: "Skip to main content", zh: "跳转到主要内容" }
  },

  sections: {
    nvidia: { en: "Company Work", zh: "公司工作" },
    publications: { en: "Publications & Talks", zh: "论文与技术演讲" },
    education: { en: "Education & Research", zh: "教育与科研" },
    internships: { en: "Internship Experience", zh: "实习经历" },
    projects: { en: "Hobbies, Projects & Internships", zh: "爱好、项目与实习经历" },
    skills: { en: "Technical Skills", zh: "技术栈" },
    contact: { en: "Contact", zh: "联系" }
  },

  buttons: {
    selectedWork: { en: "Explore Work", zh: "查看工作" },
    resumeCta: { en: "View Resume", zh: "查看简历" },
    connect: { en: "LinkedIn", zh: "领英联系" },
    explore: { en: "Details", zh: "查看详情" },
    readMore: { en: "Read More", zh: "了解更多" },
    viewPublication: { en: "View Publication", zh: "查看链接" },
    viewAllDemos: { en: "View all demos & talks", zh: "展开全部演示与演讲" },
    showFewerDemos: { en: "Show featured overview", zh: "收起完整演示列表" },
    viewAllProjects: { en: "View internships & other projects", zh: "展开实习经历与更多项目" },
    showFewerProjects: { en: "Show selected projects only", zh: "仅显示代表性项目" },
    close: { en: "Close", zh: "关闭" }
  },

  footer: {
    madeBy: { en: "Made by", zh: "作者" },
    rights: {
      en: "Photos, videos, and written content: all rights reserved.",
      zh: "照片、视频与文字内容：保留所有权利。"
    }
  },

  modal: {
    highlights: { en: "Highlights", zh: "工作亮点" },
    previous: { en: "Prev", zh: "上一个" },
    next: { en: "Next", zh: "下一个" },
    visitSite: { en: "Visit site", zh: "访问网站" }
  },

  contactEmail: "you@example.com",

  nvidiaTime: {
    en: "Your Job Title · 2023 to Present",
    zh: "你的职位 · 2023年至今"
  },

  nvidiaLead: {
    en: "A short overview of your main job or company work goes here.",
    zh: "在这里填写你的主要工作概述。"
  },

  nvidiaExperience: [
    {
      en: "Key responsibility or accomplishment.",
      zh: "主要职责或成果。"
    },
    {
      en: "Key responsibility or accomplishment.",
      zh: "主要职责或成果。"
    },
    {
      en: "Key responsibility or accomplishment.",
      zh: "主要职责或成果。"
    },
    {
      en: "Key responsibility or accomplishment.",
      zh: "主要职责或成果。"
    }
  ],

  nvidiaFeaturedDemo: {
    media: "gr1ImitationVideo",
    type: "video",
    badge: {
      en: "Featured Work",
      zh: "重点工作"
    },
    title: {
      en: "Featured Work",
      zh: "重点工作"
    },
    description: {
      en: "Short description goes here.",
      zh: "在这里填写简短描述。"
    },
    tags: ["Skill A", "Skill B", "Skill C"]
  },

  nvidiaCaseStudies: [
    {
      id: "importers",
      media: "urLousdVideo",
      type: "video",
      category: {
        en: "Category",
        zh: "分类"
      },
      title: {
        en: "Featured Work 1",
        zh: "重点工作 1"
      },
      summary: {
        en: "A short summary of this work goes here.",
        zh: "在这里填写这项工作的简短概述。"
      },
      highlights: {
        en: [
          "Key highlight or accomplishment.",
          "Key highlight or accomplishment."
        ],
        zh: [
          "重点成果或亮点。",
          "重点成果或亮点。"
        ]
      },
      tags: ["Skill A", "Skill B", "Skill C"],
      link: {
        text: { en: "Learn more", zh: "了解更多" },
        url: "https://example.com/"
      }
    },
    {
      id: "humanoids",
      media: "h1TrainVideo",
      type: "video",
      category: {
        en: "Category",
        zh: "分类"
      },
      title: {
        en: "Featured Work 2",
        zh: "重点工作 2"
      },
      summary: {
        en: "A short summary of this work goes here.",
        zh: "在这里填写这项工作的简短概述。"
      },
      highlights: {
        en: [
          "Key highlight or accomplishment.",
          "Key highlight or accomplishment."
        ],
        zh: [
          "重点成果或亮点。",
          "重点成果或亮点。"
        ]
      },
      tags: ["Skill A", "Skill B", "Skill C"],
      link: {
        text: { en: "Learn more", zh: "了解更多" },
        url: "https://example.com/"
      }
    },
    {
      id: "manipulation",
      media: "destrahVideo",
      type: "video",
      category: {
        en: "Category",
        zh: "分类"
      },
      title: {
        en: "Featured Work 3",
        zh: "重点工作 3"
      },
      summary: {
        en: "A short summary of this work goes here.",
        zh: "在这里填写这项工作的简短概述。"
      },
      highlights: {
        en: [
          "Key highlight or accomplishment.",
          "Key highlight or accomplishment."
        ],
        zh: [
          "重点成果或亮点。",
          "重点成果或亮点。"
        ]
      },
      tags: ["Skill A", "Skill B", "Skill C"],
      link: {
        text: { en: "Learn more", zh: "了解更多" },
        url: "https://example.com/"
      }
    },
    {
      id: "talks",
      media: "gtcDexterousHands",
      type: "image",
      category: {
        en: "Category",
        zh: "分类"
      },
      title: {
        en: "Featured Work 4",
        zh: "重点工作 4"
      },
      summary: {
        en: "A short summary of this work goes here.",
        zh: "在这里填写这项工作的简短概述。"
      },
      highlights: {
        en: [
          "Key highlight or accomplishment.",
          "Key highlight or accomplishment."
        ],
        zh: [
          "重点成果或亮点。",
          "重点成果或亮点。"
        ]
      },
      tags: ["Skill A", "Skill B", "Skill C"],
      link: {
        text: { en: "Learn more", zh: "了解更多" },
        url: "https://example.com/"
      }
    }
  ],

  nvidiaCarouselItems: [
    {
      media: "urLousdVideo",
      type: "video",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 1",
        zh: "演示或演讲 1"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    },
    {
      media: "frankaMoveitVideo",
      type: "video",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 2",
        zh: "演示或演讲 2"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    },
    {
      media: "carterOutdoorVideo",
      type: "video",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 3",
        zh: "演示或演讲 3"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    },
    {
      media: "leatherbackVideo",
      type: "video",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 4",
        zh: "演示或演讲 4"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    },
    {
      media: "destrahVideo",
      type: "video",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 5",
        zh: "演示或演讲 5"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    },
    {
      media: "frankaDrawerVideo",
      type: "video",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 6",
        zh: "演示或演讲 6"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    },
    {
      media: "claw",
      type: "video",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 7",
        zh: "演示或演讲 7"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    },
    {
      media: "gr1ImitationVideo",
      type: "video",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 8",
        zh: "演示或演讲 8"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    },
    {
      media: "agilityWalkVideo",
      type: "video",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 9",
        zh: "演示或演讲 9"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    },
    {
      media: "h1TrainVideo",
      type: "video",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 10",
        zh: "演示或演讲 10"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    },
    {
      media: "h1FlipGif",
      type: "video",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 11",
        zh: "演示或演讲 11"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    },
    {
      media: "gtcDexterousHands",
      type: "image",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 12",
        zh: "演示或演讲 12"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    },
    {
      media: "siggraphTalk",
      type: "image",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 13",
        zh: "演示或演讲 13"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    },
    {
      media: "gtc_lousd",
      type: "image",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 14",
        zh: "演示或演讲 14"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    },
    {
      media: "gtc_sil",
      type: "image",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 15",
        zh: "演示或演讲 15"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    },
    {
      media: "newton",
      type: "image",
      category: { en: "Category", zh: "分类" },
      title: {
        en: "Demo or Talk 16",
        zh: "演示或演讲 16"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      }
    }
  ],

  publications: [
    {
      id: 7,
      title: {
        en: "Publication or Talk 1",
        zh: "论文或演讲 1"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      media: "dextrousHandImage",
      projectLink: "https://example.com/",
      type: "ACM"
    },
    {
      id: 8,
      title: {
        en: "Publication or Talk 2",
        zh: "论文或演讲 2"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      media: "robotStackVideo",
      projectLink: null,
      type: "IEEE"
    },
    {
      id: 0,
      title: {
        en: "Publication or Talk 3",
        zh: "论文或演讲 3"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      media: "destrahVideo",
      projectLink: "https://example.com/",
      type: "ACM"
    },
    {
      id: 1,
      title: {
        en: "Publication or Talk 4",
        zh: "论文或演讲 4"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      media: "hriLabGif",
      projectLink: "https://example.com/",
      type: "IEEE"
    },
    {
      id: 2,
      title: {
        en: "Publication or Talk 5",
        zh: "论文或演讲 5"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      media: "urLousdVideo",
      projectLink: "https://example.com/",
      type: "ACM"
    },
    {
      id: 3,
      title: {
        en: "Publication or Talk 6",
        zh: "论文或演讲 6"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      media: "h1SilVideo",
      projectLink: "https://example.com/",
      type: "IEEE"
    },
    {
      id: 4,
      title: {
        en: "Publication or Talk 7",
        zh: "论文或演讲 7"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      media: "h1TrainVideo",
      projectLink: "https://example.com/",
      type: "ACM"
    },
    {
      id: 5,
      title: {
        en: "Publication or Talk 8",
        zh: "论文或演讲 8"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      media: "carterOutdoorVideo",
      projectLink: "https://example.com/",
      type: "IEEE"
    },
    {
      id: 6,
      title: {
        en: "Publication or Talk 9",
        zh: "论文或演讲 9"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      media: "clawVideo",
      projectLink: "https://example.com/",
      type: "ACM"
    }
  ],

  education: [
    {
      title: {
        en: "School or Lab 1",
        zh: "学校或实验室 1"
      },
      date: "Degree · Field of study",
      para: {
        en: "A short paragraph about this goes here.",
        zh: "在这里填写简短介绍。"
      },
      imageSrc: WaterlooLogo,
      workImg: WaterlooImg,
      url: "https://example.com/",
      description: [
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        }
      ]
    },
    {
      title: {
        en: "School or Lab 2",
        zh: "学校或实验室 2"
      },
      date: "Degree · Field of study",
      para: {
        en: "A short paragraph about this goes here.",
        zh: "在这里填写简短介绍。"
      },
      imageSrc: AirLabLogo,
      workImg: AirLabImg,
      url: "https://example.com/",
      description: [
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        }
      ]
    },
    {
      title: {
        en: "School or Lab 3",
        zh: "学校或实验室 3"
      },
      date: "Degree · Field of study",
      para: {
        en: "A short paragraph about this goes here.",
        zh: "在这里填写简短介绍。"
      },
      imageSrc: StanfordLogo,
      workImg: StanfordImg,
      url: "https://example.com/",
      description: [
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        }
      ]
    }
  ],

  projects: [
    {
      title: {
        en: "Company or Internship 1",
        zh: "公司或实习 1"
      },
      position: {
        en: "Your Role - Company",
        zh: "你的职位 - 公司"
      },
      para: {
        en: "A short paragraph about this goes here.",
        zh: "在这里填写简短介绍。"
      },
      imageSrc: TeslaIcon,
      date: "MM/YYYY - MM/YYYY",
      description: [
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        }
      ],
      workImg: TeslaImg
    },
    {
      title: {
        en: "Company or Internship 2",
        zh: "公司或实习 2"
      },
      position: {
        en: "Your Role - Company",
        zh: "你的职位 - 公司"
      },
      para: {
        en: "A short paragraph about this goes here.",
        zh: "在这里填写简短介绍。"
      },
      imageSrc: NVIDIAIcon,
      date: "MM/YYYY - MM/YYYY",
      description: [
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        }
      ],
      workImg: IsaacSim
    },
    {
      title: {
        en: "Company or Internship 3",
        zh: "公司或实习 3"
      },
      position: {
        en: "Your Role - Company",
        zh: "你的职位 - 公司"
      },
      para: {
        en: "A short paragraph about this goes here.",
        zh: "在这里填写简短介绍。"
      },
      imageSrc: EcobeeIcon,
      date: "MM/YYYY - MM/YYYY",
      description: [
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        }
      ],
      workImg: ecobee
    },
    {
      title: {
        en: "Company or Internship 4",
        zh: "公司或实习 4"
      },
      position: {
        en: "Your Role - Company",
        zh: "你的职位 - 公司"
      },
      para: {
        en: "A short paragraph about this goes here.",
        zh: "在这里填写简短介绍。"
      },
      imageSrc: UwaterlooIcon,
      date: "MM/YYYY - MM/YYYY",
      description: [
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        }
      ],
      workImg: uwaterloo
    },
    {
      title: {
        en: "Company or Internship 5",
        zh: "公司或实习 5"
      },
      position: {
        en: "Your Role - Company",
        zh: "你的职位 - 公司"
      },
      para: {
        en: "A short paragraph about this goes here.",
        zh: "在这里填写简短介绍。"
      },
      imageSrc: KhazanahIcon,
      date: "MM/YYYY - MM/YYYY",
      description: [
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        }
      ],
      workImg: Khazanah
    },
    {
      title: {
        en: "Company or Internship 6",
        zh: "公司或实习 6"
      },
      position: {
        en: "Your Role - Company",
        zh: "你的职位 - 公司"
      },
      para: {
        en: "A short paragraph about this goes here.",
        zh: "在这里填写简短介绍。"
      },
      imageSrc: FordIcon,
      date: "MM/YYYY - MM/YYYY",
      description: [
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        },
        {
          en: "Short description goes here.",
          zh: "在这里填写简短描述。"
        }
      ],
      workImg: ford
    }
  ],

  personalNote: {
    en: "A short note about what you do outside of work.",
    zh: "在这里写一段工作之外的生活。"
  },

  projectsCarouselItems: [
    {
      media: "capstoneVideo",
      type: "video",
      featured: true,
      tag: { en: "Tag", zh: "标签" },
      title: {
        en: "Project 1",
        zh: "项目 1"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      },
      buttons: [
        {
          text: { en: "Learn more", zh: "了解更多" },
          url: "https://github.com/"
        }
      ]
    },
    {
      media: "pilotImg",
      type: "image",
      featured: true,
      tag: { en: "Tag", zh: "标签" },
      title: {
        en: "Project 2",
        zh: "项目 2"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      },
      buttons: []
    },
    {
      media: "airplaneImage",
      type: "image",
      featured: true,
      tag: { en: "Tag", zh: "标签" },
      title: {
        en: "Project 3",
        zh: "项目 3"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      },
      buttons: [
        {
          text: { en: "Learn more", zh: "了解更多" },
          url: "https://github.com/"
        }
      ]
    },
    {
      media: "watoImage",
      type: "image",
      featured: false,
      tag: { en: "Tag", zh: "标签" },
      title: {
        en: "Project 4",
        zh: "项目 4"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      },
      buttons: [
        {
          text: { en: "Learn more", zh: "了解更多" },
          url: "https://example.com/"
        }
      ]
    },
    {
      media: "wearableImg",
      type: "image",
      featured: false,
      tag: { en: "Tag", zh: "标签" },
      title: {
        en: "Project 5",
        zh: "项目 5"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      },
      buttons: [
        {
          text: { en: "Learn more", zh: "了解更多" },
          url: "https://example.com/"
        },
        {
          text: { en: "Learn more", zh: "了解更多" },
          url: "https://example.com/"
        }
      ]
    },
    {
      media: "webappImg",
      type: "image",
      featured: false,
      tag: { en: "Tag", zh: "标签" },
      title: {
        en: "Project 6",
        zh: "项目 6"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      },
      buttons: [
        {
          text: { en: "Learn more", zh: "了解更多" },
          url: "https://example.com/"
        },
        {
          text: { en: "Learn more", zh: "了解更多" },
          url: "https://example.com/"
        }
      ]
    },
    {
      media: "mte380Img",
      type: "image",
      featured: false,
      tag: { en: "Tag", zh: "标签" },
      title: {
        en: "Project 7",
        zh: "项目 7"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      },
      buttons: [
        {
          text: { en: "Learn more", zh: "了解更多" },
          url: "https://github.com/"
        }
      ]
    },
    {
      media: "hisecurityImage",
      type: "image",
      featured: false,
      tag: { en: "Tag", zh: "标签" },
      title: {
        en: "Project 8",
        zh: "项目 8"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      },
      buttons: [
        {
          text: { en: "Learn more", zh: "了解更多" },
          url: "https://example.com/"
        }
      ]
    },
    {
      media: "vexImg",
      type: "image",
      featured: false,
      tag: { en: "Tag", zh: "标签" },
      title: {
        en: "Project 9",
        zh: "项目 9"
      },
      subtitle: {
        en: "Subtitle or date goes here",
        zh: "在这里填写副标题或日期"
      },
      description: {
        en: "Short description goes here.",
        zh: "在这里填写简短描述。"
      },
      buttons: [
        {
          text: { en: "Learn more", zh: "了解更多" },
          url: "https://example.com/"
        }
      ]
    }
  ],

  skills: [
    {
      title: { en: "Skill Category 1", zh: "技能类别 1" },
      img: clangIcon,
      para: "Skill A, Skill B, Skill C"
    },
    {
      title: { en: "Skill Category 2", zh: "技能类别 2" },
      img: codeIcon,
      para: "Skill A, Skill B, Skill C"
    },
    {
      title: { en: "Skill Category 3", zh: "技能类别 3" },
      img: RPIIcon,
      para: "Skill A, Skill B, Skill C"
    },
    {
      title: { en: "Skill Category 4", zh: "技能类别 4" },
      img: openCVIcon,
      para: "Skill A, Skill B, Skill C"
    },
    {
      title: { en: "Skill Category 5", zh: "技能类别 5" },
      img: SolidworksIcon,
      para: "Skill A, Skill B, Skill C"
    },
    {
      title: { en: "Skill Category 6", zh: "技能类别 6" },
      img: rosIcon,
      para: "Skill A, Skill B, Skill C"
    },
    {
      title: { en: "Skill Category 7", zh: "技能类别 7" },
      img: isaacsIcon,
      para: "Skill A, Skill B, Skill C"
    },
    {
      title: { en: "Skill Category 8", zh: "技能类别 8" },
      img: airplaneIcon,
      para: {
        en: "A short paragraph about this goes here.",
        zh: "在这里填写简短介绍。"
      }
    }
  ],

  contactSubHeading: {
    en: "Let's chat about the things you care about.",
    zh: "欢迎交流你感兴趣的话题。"
  },

  social: [
    {
      img: githubIcon,
      label: "GitHub",
      url: "https://github.com/"
    },
    {
      img: googleScholarIcon,
      label: "Google Scholar",
      url: "https://scholar.google.com/"
    },
    {
      img: orcidIcon,
      label: "ORCID",
      url: "https://orcid.org/"
    },
    {
      img: linkedinIcon,
      label: "LinkedIn",
      url: "https://www.linkedin.com/"
    }
  ]
}

// Vite (Astro) imports images as ImageMetadata objects ({ src, width, ... })
// and SVGs as components carrying the same fields; components expect URLs.
export const resolveAsset = (asset) => {
  if (!asset) return ""
  if (typeof asset === "string") return asset
  return typeof asset.src === "string" ? asset.src : ""
}

const isAssetModule = (value) =>
  (typeof value === "object" || typeof value === "function") &&
  value !== null &&
  typeof value.src === "string" &&
  "width" in value

const normalizeAssets = (value) => {
  if (isAssetModule(value)) return value.src
  if (Array.isArray(value)) return value.map(normalizeAssets)
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, normalizeAssets(item)])
    )
  }
  return value
}

export default normalizeAssets(siteData)
