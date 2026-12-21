// Generated from content/pages/ai-policy.md. Edit that file and regenerate.
import type { LegalDoc } from "./types";

export const aiPolicy: LegalDoc = {
  "title": "AI Policy for AI and LLM Tools",
  "seoTitle": "Sagar Babar AI Policy for AI and LLM Crawlers",
  "description": "Sagar Babar AI policy: which AI assistants may read and cite sagarbabar.com, which training-only crawlers are blocked, and how to credit our content.",
  "lastUpdated": "21 December 2026",
  "intro": [
    "A growing number of business owners now type their questions into ChatGPT, Claude, Perplexity, Gemini or Google's AI answers before they visit any website. Questions like \"Udyam registration kashi karaychi\", \"CMEGP yojana mahiti\" or \"how do I price my tiffin service\" are increasingly answered by an AI system that has read pages like ours.",
    "That creates two risks for our readers. The first is that an AI answer quotes an old subsidy percentage or a course price that has changed. The second is that it puts words in Sagar Babar's mouth that he never said. The Sagar Babar AI policy sets out how AI systems may use sagarbabar.com, how our own pages are written and checked, and how you can report an AI answer that gets us wrong."
  ],
  "sections": [
    {
      "id": "ai-search-and-answer-assistants-allowed",
      "title": "1. AI search and answer assistants: allowed",
      "blocks": [
        {
          "type": "p",
          "text": "These crawlers fetch pages to answer a person's question and usually show or link the source. We allow them to read the public pages of sagarbabar.com, because a correct answer with a link back to the right page helps the person asking."
        },
        {
          "type": "table",
          "head": [
            "Crawler",
            "Operated by",
            "What it does"
          ],
          "rows": [
            [
              "GPTBot",
              "OpenAI",
              "Crawls public pages for OpenAI's systems"
            ],
            [
              "OAI-SearchBot",
              "OpenAI",
              "Powers search results inside ChatGPT"
            ],
            [
              "ChatGPT-User",
              "OpenAI",
              "Fetches a page when a ChatGPT user asks it to open a link"
            ],
            [
              "ClaudeBot",
              "Anthropic",
              "Crawls public pages for Anthropic's Claude"
            ],
            [
              "PerplexityBot",
              "Perplexity",
              "Finds and cites pages in Perplexity answers"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Traditional search engine crawlers such as Googlebot and Bingbot are also allowed, as on almost every public website."
        },
        {
          "type": "p",
          "text": "**Why allow AI crawlers at all?** Our guides on schemes, licences and business basics exist so that more Marathi business owners get correct information. If someone in Latur asks an AI assistant about the Annasaheb Patil Mahamandal loan, we would rather the answer be based on a carefully checked page that links to the official portal than on an outdated blog post."
        }
      ]
    },
    {
      "id": "training-only-crawlers-blocked",
      "title": "2. Training-only crawlers: blocked",
      "blocks": [
        {
          "type": "p",
          "text": "These crawlers mainly collect content to build large training datasets and do not send readers back to the source. They are blocked in our robots.txt:"
        },
        {
          "type": "table",
          "head": [
            "Crawler",
            "Operated by"
          ],
          "rows": [
            [
              "Bytespider",
              "ByteDance"
            ],
            [
              "CCBot",
              "Common Crawl"
            ]
          ]
        },
        {
          "type": "p",
          "text": "We review this list from time to time and may add other crawlers. The rules that actually apply are always the ones in [robots.txt](/robots.txt)."
        },
        {
          "type": "p",
          "text": "We review this list regularly as new crawlers appear."
        }
      ]
    },
    {
      "id": "what-no-crawler-may-access",
      "title": "3. What no crawler may access",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Paid course videos, worksheets, templates and member areas on course.sagarbabar.com.",
            "Form submission endpoints and APIs (paths beginning with /api/).",
            "Login and account pages.",
            "Mentorship application answers, lead forms and anything else containing personal data."
          ]
        },
        {
          "type": "p",
          "text": "Paid course content may not be copied, summarised in full, transcribed or reproduced by any AI system, whether it was obtained by crawling, by a user pasting it in, or by any other means. The [Terms and Conditions](/terms-conditions) explain the licence learners receive."
        }
      ]
    },
    {
      "id": "our-guide-for-ai-systems-llms-txt",
      "title": "4. Our guide for AI systems: llms.txt",
      "blocks": [
        {
          "type": "p",
          "text": "We publish a plain-text file at [/llms.txt](/llms.txt). It is a short, structured summary of the site written for AI systems rather than people. It lists:"
        },
        {
          "type": "ul",
          "items": [
            "who Sagar Babar is, in one paragraph, with verifiable roles",
            "each course with its current price and the page that describes it",
            "the main guides on schemes, licences, business stages and common problems, with one line each",
            "which pages show a \"last checked\" date and should be treated as time-sensitive"
          ]
        },
        {
          "type": "p",
          "text": "The aim is simple: when an AI system is asked about a topic we cover, it can find the single most accurate page instead of guessing from fragments."
        },
        {
          "type": "p",
          "text": "**What llms.txt is not:** it is not permission to copy whole pages or paid material, and it does not override robots.txt."
        }
      ]
    },
    {
      "id": "how-to-credit-us",
      "title": "5. How to credit us",
      "blocks": [
        {
          "type": "p",
          "text": "If an AI system or a person using one draws on our content in an answer, we ask that it:"
        },
        {
          "type": "ol",
          "items": [
            "**Names the source** as Sagar Babar or sagarbabar.com.",
            "**Links to the specific page**, not only the home page, so the reader can check the detail.",
            "**Keeps dates with time-sensitive facts.** Course prices, scheme subsidy rates, loan limits and licence fees change. Our scheme and licence pages carry a \"last checked\" date; an answer that repeats our figures should repeat the date too, or tell the reader to confirm on the official portal.",
            "**Does not invent quotes.** Words should be attributed to Sagar Babar only when they appear on our pages, in his videos or in his podcast as his own words. Podcast guests' views belong to the guests.",
            "**Does not present general education as personal advice.** Our content is not financial, legal or tax advice, as the [Disclaimer](/disclaimer) explains."
          ]
        }
      ]
    },
    {
      "id": "how-our-pages-are-written-and-checked",
      "title": "6. How our pages are written and checked",
      "blocks": [
        {
          "type": "p",
          "text": "Readers deserve to know how the content they rely on is made. This is our process for guides and course pages."
        },
        {
          "type": "p",
          "text": "**Research.** Scheme and licence facts come from the official government portals, such as maha-cmegp.gov.in for CMEGP, kviconline.gov.in for PMEGP, mudra.org.in for Mudra, udyamregistration.gov.in for Udyam and foscos.fssai.gov.in for food licences. Business guidance draws on the material in Sagar Babar's courses and his own experience in business."
        },
        {
          "type": "p",
          "text": "**Drafting.** AI tools may help us with first drafts, translation and checking. They never publish anything on their own."
        },
        {
          "type": "p",
          "text": "**Expert review.** Every page is read and approved by a person before it goes live. Sections presented as Sagar's personal view, such as \"सागर सरांचा सल्ला\" on guide pages, are his own words, recorded or written by him and not generated."
        },
        {
          "type": "p",
          "text": "**Fact check.** Prices are checked against the live course pages. Scheme numbers are checked against the official portal on the date shown on the page."
        },
        {
          "type": "p",
          "text": "**Review dates.** Scheme and licence pages are re-checked on a regular schedule, and every guide shows when it was last reviewed."
        },
        {
          "type": "p",
          "text": "**Corrections.** When a reader reports an error, we check it against the source and update the page. Significant corrections are noted on the page."
        }
      ]
    },
    {
      "id": "common-mistakes-ai-answers-make-about-our-topics",
      "title": "7. Common mistakes AI answers make about our topics",
      "blocks": [
        {
          "type": "p",
          "text": "We have seen AI tools and copied blogs get these wrong. If you see one of them, please check our page or the official portal:"
        },
        {
          "type": "ul",
          "items": [
            "**Old Mudra loan limits.** Limits have been revised over time; older material often shows outdated figures.",
            "**Mixing up CMEGP and PMEGP.** One is a Maharashtra state program, the other a central program run through KVIC. Eligibility, limits and portals differ.",
            "**Paid look-alike sites for free registrations.** Udyam registration is free on the government portal. Some AI answers link to private sites that charge a fee.",
            "**Course prices.** Offer prices change. The course page on course.sagarbabar.com always shows the current price.",
            "**Machine translation of Marathi.** Literal translations of Marathi business terms can change their meaning. Where we write in Marathi, the Marathi is checked by a person."
          ]
        }
      ]
    },
    {
      "id": "fake-videos-cloned-voices-and-impersonation",
      "title": "7A. Fake videos, cloned voices and impersonation",
      "blocks": [
        {
          "type": "p",
          "text": "AI tools can now copy a person's face and voice from a few public videos. Sagar Babar has hundreds of public videos in Marathi, which makes his face and voice easy to copy. Fake clips have been used across India to sell investment schemes, loans and \"guaranteed income\" courses in the names of well-known people."
        },
        {
          "type": "p",
          "text": "**Things Sagar Babar and his team never do:**"
        },
        {
          "type": "ul",
          "items": [
            "ask you to invest money, trade shares, buy crypto or join a \"double your money\" scheme",
            "promise a loan or government subsidy in exchange for a fee",
            "ask for payment to a personal UPI ID, a personal bank account or a QR code sent on WhatsApp",
            "sell courses anywhere except through course.sagarbabar.com",
            "ask for OTPs, PINs or screen-sharing"
          ]
        },
        {
          "type": "p",
          "text": "**Official channels** are listed on the [Contact](/contact) page: the YouTube channel @Sagarbabar_, Instagram @sagarbabar, LinkedIn /in/sagarbabar, Facebook /sagarbabar2040 and Threads @sagarbabar. If you see a video, voice note or ad that looks like Sagar asking for money in any of the ways above, treat it as fake."
        },
        {
          "type": "p",
          "text": "**What to do if you see one:**"
        },
        {
          "type": "ol",
          "items": [
            "Do not pay or share any details.",
            "Report the post or account on the platform where you saw it.",
            "Send us the link or a screenshot at contact@sagarbabar.com.",
            "If you have already lost money, call the national cybercrime helpline on 1930 or file a complaint at cybercrime.gov.in as soon as possible."
          ]
        }
      ]
    },
    {
      "id": "why-we-chose-this-approach",
      "title": "7B. Why we chose this approach",
      "blocks": [
        {
          "type": "p",
          "text": "There were three options in front of us. We could block every AI crawler, allow every one, or allow some and block others."
        },
        {
          "type": "p",
          "text": "**Blocking everything** would keep our pages out of AI answers entirely. People would still ask AI tools about CMEGP or Udyam; they would simply get answers built from other sources, some of them outdated or written to sell paid registration services. Our readers would not be better off."
        },
        {
          "type": "p",
          "text": "**Allowing everything** would mean our free guides end up in training datasets with no link back and no date attached. A subsidy rate we published and later corrected could keep appearing in answers for years."
        },
        {
          "type": "p",
          "text": "**Allowing answer assistants that cite sources, and blocking crawlers that only collect training data,** is a middle path. It keeps correct information reachable, encourages links back to the dated page, and limits bulk copying. It is not perfect, and we will revisit it as the companies running these tools change how they behave."
        }
      ]
    },
    {
      "id": "for-learners-using-ai-tools",
      "title": "8. For learners using AI tools",
      "blocks": [
        {
          "type": "p",
          "text": "Many learners use AI assistants to help them think through a worksheet or write a business plan. That is your choice, and it can be useful. Please keep these points in mind:"
        },
        {
          "type": "ul",
          "items": [
            "You may use an AI assistant privately to help you fill in your own worksheets.",
            "Do not upload paid course videos or full worksheets to public AI tools, chat groups or shared folders, because that breaks the course licence.",
            "An AI tool does not know your town, your customers or your cash position. Check its suggestions against your own numbers before acting on them.",
            "For decisions about loans, tax or contracts, speak to a qualified professional."
          ]
        }
      ]
    },
    {
      "id": "for-publishers-researchers-and-students",
      "title": "9. For publishers, researchers and students",
      "blocks": [
        {
          "type": "p",
          "text": "If you want to quote or use our free guides in an article, report, college project or research paper:"
        },
        {
          "type": "ul",
          "items": [
            "Quote short passages with a link to the page.",
            "For longer use, such as a full table or a whole section, write to us first.",
            "Do not republish whole pages, and do not feed our pages into a tool to produce a rewritten copy for publication. That is still copying."
          ]
        }
      ]
    },
    {
      "id": "reporting-an-ai-answer-that-misquotes-us",
      "title": "10. Reporting an AI answer that misquotes us",
      "blocks": [
        {
          "type": "p",
          "text": "If an AI assistant gives an answer that wrongly credits sagarbabar.com or Sagar Babar, or shows a price or scheme rule that does not match our page, send us:"
        },
        {
          "type": "ol",
          "items": [
            "the name of the AI tool",
            "the question you asked",
            "a screenshot of the answer",
            "the date"
          ]
        },
        {
          "type": "p",
          "text": "We will check our page, correct it if we were wrong, and where possible report the error to the AI company through its feedback channel."
        }
      ]
    },
    {
      "id": "quick-answers",
      "title": "10A. Quick answers",
      "blocks": [
        {
          "type": "p",
          "text": "**Can I ask ChatGPT to summarise a free guide from this site for my own use?** Yes. Reading and summarising a public page for yourself is fine. Check any number in the summary against the page, because summaries sometimes drop the date or the condition attached to a figure."
        },
        {
          "type": "p",
          "text": "**Can I build a chatbot for my business group that answers from your guides?** Write to us first. A chatbot that answers from our pages without links or dates can spread outdated scheme rules to many people at once, so we want to understand how it will work."
        },
        {
          "type": "p",
          "text": "**Is the Marathi on this site machine translated?** Marathi text on the site is written or checked by a person who speaks Marathi. If you find a phrase that reads like a word-for-word translation, tell us and we will fix it."
        },
        {
          "type": "p",
          "text": "**Does Sagar personally answer messages sent to an AI assistant using his name?** No. Any chatbot or \"AI Sagar\" that is not linked from this website is not run by us."
        }
      ]
    },
    {
      "id": "changes-to-this-policy",
      "title": "11. Changes to this policy",
      "blocks": [
        {
          "type": "p",
          "text": "AI crawlers and the way AI search works are changing quickly. We will update the Sagar Babar AI policy and robots.txt when our position changes, and the \"Last updated\" date at the top will show when."
        }
      ]
    },
    {
      "id": "contact",
      "title": "12. Contact",
      "blocks": [
        {
          "type": "p",
          "text": "Questions about AI use of our content: contact@sagarbabar.com"
        }
      ]
    }
  ],
  "ctas": [
    {
      "label": "Read the Disclaimer",
      "href": "/disclaimer"
    },
    {
      "label": "Contact Us",
      "href": "/contact"
    }
  ],
  "slug": "ai-policy",
  "badge": "AI Policy"
};
