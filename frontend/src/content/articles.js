export const collections = {
  news: {
    title: "News & Insights",
    intro: "Inside KGS, from monthly industry talks to a graduate engineer's first project.",
    posts: [
      {
        slug: "techtalk-friday",
        category: "Life at KGS",
        image: "techtalk-friday",
        title: "Who speaks at KGS TechTalk Friday?",
        summary: "The monthly series brings engineers into conversation with people who work in software architecture, cloud infrastructure and startups.",
        sections: [
          ["Meet the speakers", "The KGS Industry Experience Guide lists Vivek Sridhar from Microsoft for Startups, Emmanuel R Williams from American Express and Amith Ajith from AB InBev among the speakers. Their work spans startup technology, enterprise architecture and cloud infrastructure."],
          ["One question, three perspectives", "Imagine a checkout service that slows down during a sale. A startup team might need a fix it can ship today. An architect might examine how orders move between services. A cloud engineer might look at which resources run out first. Asking each speaker what they would measure first can reveal how their responsibilities shape their decisions."],
          ["Bring a question from your project", "Pick one decision your team is weighing. Describe the constraint in a sentence, then ask what evidence would change the speaker's mind. That gives you a specific idea to test after the session."],
        ],
      },
      {
        slug: "deployment-countdown",
        category: "Project readiness",
        image: "deployment-readiness",
        title: "Inside the 15 days before project deployment",
        summary: "A closer look at how KGS prepares graduate engineers for meetings, written updates and their first handover.",
        sections: [
          ["Before the first call", "The KGS deployment countdown covers the everyday tools of project work. Participants set up Outlook and Teams, practise scheduling meetings and check their audio and camera setup. The programme also covers how to introduce yourself and deliver a one-minute update."],
          ["What a useful update sounds like", "Consider a graduate testing a search feature. A useful update might be, “Search now returns results for product names. I found a problem with names containing spaces. I need two examples from the catalogue team before I can finish testing.” The team can tell what changed and who can help."],
          ["Beyond the meeting", "The countdown also covers timesheets, leave, professional profiles and portfolio preparation. A useful exercise before joining a project is to write down where the team records work, who reviews it and how to flag a delay."],
        ],
      },
      {
        slug: "graduate-deployments",
        category: "Graduate careers",
        image: "hall-of-fame",
        title: "Explore 15 KGS graduate deployment stories",
        summary: "The Success Stories page brings all 15 cards from the homepage carousel together in one gallery.",
        sections: [
          ["A closer look at the gallery", "On the KGS homepage, deployment stories rotate through a carousel. The Success Stories page keeps all 15 profiles together so you can compare them at your own pace and return to a particular graduate's story."],
          ["From a profile to a project", "Choose a profile that catches your attention and identify one question you would ask that engineer about their first assignment. What did they build? What did they have to learn? Use those questions to prepare a short account of your own project and the part you delivered."],
        ],
        link: ["/success-stories/", "Explore all 15 stories"],
      },
    ],
  },
  blogs: {
    title: "Blogs",
    intro: "Small engineering problems you can work through in your next project.",
    posts: [
      {
        slug: "trace-a-search",
        category: "Full stack",
        image: "python-full-stack",
        title: "Why does a working search box show no results?",
        summary: "Follow one search from the browser to the database and back to find where a result disappears.",
        sections: [
          ["Start with one known result", "Add a product named Blue Mug to a local test catalogue. Search for its exact name. Before changing any code, open the browser's Network panel and check whether submitting the form sends a request. If nothing appears, inspect the form handler first."],
          ["Compare both sides of the API", "Suppose the request sends a parameter called query, while the server reads q. The server sees an empty search even though the browser shows Blue Mug. Agree on one parameter name and write a request test that expects the product ID in the response."],
          ["Check the response shape", "If the response contains the mug but the screen stays blank, compare the JSON with the component's input. A component reading results will miss an array stored under items. Add a UI test for the known product and a second test for a genuinely empty search."],
        ],
      },
      {
        slug: "duplicate-orders",
        category: "Data engineering",
        image: "data-engineering",
        title: "When a second import doubles your sales total",
        summary: "Use a three-order example to design a data pipeline that can safely process the same file twice.",
        sections: [
          ["Reproduce the error", "Create a file with three distinct order IDs and amounts of 100, 150 and 250. The first import should total 500. Run the same import again. A total of 1,000 tells you the pipeline counted every order twice."],
          ["Decide what makes a row unique", "If each row represents an order, enforce uniqueness on the order ID. If each row represents a line item, use the order ID together with a line ID. Using the order ID alone would discard valid items from a multi-item purchase."],
          ["Test a correction", "Change the second order from 150 to 175 and import the revised file. For a table that stores the latest version of each order, update the matching record. Verify that the table still has three orders and the total is now 525. Run the corrected file once more and check that both numbers stay put."],
        ],
      },
      {
        slug: "accuracy-and-recall",
        category: "AI & machine learning",
        image: "ai-ml-lab",
        title: "How a model can be 95% accurate and miss every urgent ticket",
        summary: "A support queue of 100 tickets makes the difference between accuracy, precision and recall easy to see.",
        sections: [
          ["Build a baseline", "Imagine 95 routine tickets and five urgent ones. A model that labels every ticket routine gets 95 answers right. Its accuracy is 95%, but it finds zero of the five urgent tickets. Its recall for urgent tickets is zero."],
          ["Count the alerts", "A second model raises eight alerts. Four are urgent and four are routine. It catches four of the five urgent tickets, so recall is 80%. Four of its eight alerts are correct, so precision is 50%."],
          ["Choose a threshold", "Ask the support team how many alerts it can review and what happens when an urgent ticket waits. Compare several thresholds on validation data, recording both missed urgent tickets and unnecessary alerts. Once you choose a threshold, evaluate it on a separate test set."],
        ],
      },
    ],
  },
};
