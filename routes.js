/* Shared reading paths. Chapter content remains in its original HTML files. */
(function(){
"use strict";
const routes=[
  {
    "id": "story",
    "label": "Explain it like I’m five",
    "short": "The story",
    "color": "#8a5b22",
    "soft": "#f9e8c9",
    "desc": "Follow the experiment from the beginning. No background in games, business or mathematics is needed.",
    "steps": [
      [
        "game",
        "The garlic problem",
        "I only wanted to make some potions. Start with a small, familiar problem: finding enough of an ingredient I use every day."
      ],
      [
        "cupboard",
        "The uneven cupboard",
        "Why do some ingredients disappear while others pile up?"
      ],
      [
        "guides",
        "The popular recipes",
        "The usual high-value recipes create a drain on a few occasionally acquired ingredients."
      ],
      [
        "notebook",
        "My recipe notebook",
        "Knowing a few recipes helps, but keeping track of them and moving ingredients is still work."
      ],
      [
        "storage",
        "Several homes",
        "More storage can make it harder to see what I have."
      ],
      [
        "batch",
        "When to make another batch",
        "What should I sell, what should I keep for myself, and when is it worth making more?"
      ],
      [
        "puzzles",
        "The spreadsheet puzzle",
        "To calculate a plan, AI needs reliable data that can be matched to the inventory."
      ],
      [
        "screens",
        "Behind your screen",
        "Discover how the same idea connects photographs and descriptions when you shop online."
      ],
      [
        "requirements",
        "What I actually want",
        "The goal sounds simple, but written business requirements and rules tell AI what a good answer really means."
      ],
      [
        "optimization",
        "A better plan",
        "Once I know I cannot simply collect everything, I ask an AI to help me choose what to make."
      ],
      [
        "execution",
        "Making potions",
        "A recommendation is not yet a result. Follow what actually happened when I used the plan."
      ],
      [
        "gathering",
        "Build the gathering chart",
        "See how each ingredient and its business counterpart behave as play progresses."
      ],
      [
        "replenishment",
        "Learn from the patterns",
        "Use the completed chart to understand what our system needs to learn."
      ],
      [
        "governance",
        "Remembering the rules",
        "Next time I ask, how do I make sure the same rules and constraints are remembered?"
      ],
      [
        "enterprise",
        "The business connection",
        "Recognize the same problem in a familiar workplace, without needing to know the technical machinery."
      ],
      [
        "conclusion",
        "Why systems exist",
        "Now we can distinguish solving a calculation from making an operation repeatable."
      ],
      [
        "mathematics",
        "The math behind it",
        "If you want to see why the search was so large, the mathematics is here. You already understand the problem it explains."
      ]
    ]
  },
  {
    "id": "business",
    "label": "I’m a business leader",
    "short": "Business leadership",
    "color": "#9b4835",
    "soft": "#f6ded3",
    "desc": "Why do simple activities become complicated? When is engineering worth the investment, even if AI can solve today's problem?",
    "steps": [
      [
        "founder",
        "Why does it have to be so complicated?",
        "You built a business on a vision. Why does running it now require so much machinery?"
      ],
      [
        "executive",
        "The boss has solved everything",
        "Now look at the same kind of problem from the team's point of view, when a one-time solution looks like a permanent fix."
      ],
      [
        "operations",
        "The emergency meeting",
        "The team must explain the invisible work of making a process reliable."
      ],
      [
        "screens",
        "The work behind the screen",
        "See the engineering work a customer normally never has to think about."
      ],
      [
        "financeworkbook",
        "The 50-step spreadsheet",
        "What happens when a monthly process depends on one indispensable person?"
      ],
      [
        "enterprise",
        "The deceptively simple request",
        "Imagine asking for a reliable monthly number or a production plan. The first answer can be quick, yet hidden rules, exceptions and repeated decisions make the operation risky. What would justify investing in engineering rather than doing this by hand or asking AI each time?"
      ],
      [
        "conclusion",
        "When a platform pays off",
        "Separate the cost of a single calculation from the cost of maintaining consistent, auditable decisions over time."
      ],
      [
        "governance",
        "Expose the rules",
        "If the business does not agree on its definitions, more code alone cannot resolve the disagreement. Make the decision rules visible."
      ],
      [
        "execution",
        "Measure the operation",
        "See how a recommendation reduces material handling and how recording actual execution makes the outcome verifiable."
      ],
      [
        "optimization",
        "What AI can do",
        "Examine the one-time analytical solution. Engineering is not automatically necessary for every individual calculation."
      ],
      [
        "replenishment",
        "Why rules change",
        "Acquisition constraints evolve, so a repeated process needs controlled updates rather than blind repetition."
      ],
      [
        "game",
        "A small-scale example",
        "Explore the same operational bottleneck in a setting where the entire problem is visible."
      ],
      [
        "mathematics",
        "Optional technical depth",
        "See the scale of manual search, and when it is worth delegating that work to a computational method."
      ]
    ]
  },
  {
    "id": "money",
    "label": "I’m in finance",
    "short": "Finance",
    "color": "#984363",
    "soft": "#f3dce8",
    "desc": "How much value is in your inventory? What could you earn, what should you acquire next, and what would you sacrifice?",
    "steps": [
      [
        "financeburden",
        "What have I done?",
        "You are accountable for the numbers, but the spreadsheet you built now consumes your job."
      ],
      [
        "optimization",
        "Value in the inventory",
        "A board wants to know how much value inventory can generate and what limits that amount. The experiment models relative sale-value potential under constraints, not actual yearly cash or profit. It is a first step toward a defensible forecast; realized sales, costs, demand and capacity must still be measured."
      ],
      [
        "replenishment",
        "Procure for value",
        "Which resources should be acquired next? Compare additional sale potential with the time, cost and competing uses involved in replenishment."
      ],
      [
        "execution",
        "Forecast versus actual",
        "Distinguish what a plan says we could make from actual production, and ultimately from realized receipts. Do not count stock as cash."
      ],
      [
        "governance",
        "Protect other objectives",
        "Safety stock and personal or internal demand limit monetization. Make those trade-offs explicit so an attractive total does not conceal a costly sacrifice."
      ],
      [
        "conclusion",
        "Repeatable forecasts",
        "A recurring forecast requires reliable data, versioned assumptions, actual results and a consistent process for updating them."
      ],
      [
        "enterprise",
        "Explain the financial impact",
        "Consider how leaders can ask for consistent methods, reconciliation and transparent exceptions instead of accepting unexplained totals."
      ],
      [
        "game",
        "The cost of garlic",
        "A material may be cheap in small quantities and expensive to collect in bulk. This is a useful intuition for opportunity cost."
      ],
      [
        "mathematics",
        "The value frontier",
        "Explore the search space underlying the model. A highest-value recipe does not necessarily produce the highest-value total plan."
      ]
    ]
  },
  {
    "id": "erp",
    "label": "I’m in operations",
    "short": "Operations",
    "color": "#754b90",
    "soft": "#e9dff2",
    "desc": "Learn how ERP systems support inventory, resource planning and production, and what happens when their underlying rules are wrong.",
    "steps": [
      [
        "operationsstart",
        "How does this magical machine work?",
        "You worked by hand until growth made the business harder to run. Now a new system is supposed to help."
      ],
      [
        "conclusion",
        "Open the black box",
        "An enterprise resource planning system connects records of inventory, production, purchases and other activities. It uses rules and shared data to calculate what is available, what should be made and what needs replacing. A wrong or forgotten rule can produce a perfectly consistent but wrong recommendation. This is why maintenance matters."
      ],
      [
        "execution",
        "From plan to actual",
        "Follow a real inventory movement. See the difference between planning a transaction, recording it and reconciling what happened."
      ],
      [
        "governance",
        "Rules and ownership",
        "Safety stock, restricted materials, valuation and definitions are not magic. They must have owners, documented settings, version changes and checks."
      ],
      [
        "replenishment",
        "Keep it current",
        "A good initial setting can become wrong when supply changes. Learn how actual observations can update estimates without rewriting history."
      ],
      [
        "optimization",
        "Check the calculations",
        "See how the records and rules become a production recommendation, and why an output is only as trustworthy as its inputs."
      ],
      [
        "enterprise",
        "When systems fail",
        "Consider inconsistent reporting and exceptions; ask how you would detect and correct configuration or process drift."
      ],
      [
        "game",
        "A concrete example",
        "Return to the small procurement problem that makes the need for good master data easy to see."
      ],
      [
        "mathematics",
        "Under the hood",
        "For those who want a deeper look, explore the number of choices the system can evaluate."
      ]
    ]
  },
  {
    "id": "math",
    "label": "I’m in engineering",
    "short": "Engineering",
    "color": "#365e9b",
    "soft": "#dbe6f4",
    "desc": "Explore how combinatorics and optimization solve real problems, and learn to explain their value to other people.",
    "steps": [
      [
        "engineers",
        "Apparently, it is all done",
        "A one-shot AI demonstration is celebrated; the team still has to turn it into a reliable system."
      ],
      [
        "mathematics",
        "Why combinations matter",
        "You enjoy mathematics and want to know where it helps. Start with an everyday problem whose choices grow far beyond what a person can reliably enumerate."
      ],
      [
        "optimization",
        "Make a useful model",
        "Translate human requirements into constraints and an objective, then evaluate complete production plans rather than greedy individual choices."
      ],
      [
        "execution",
        "Test against reality",
        "A mathematical answer matters when it changes actual decisions. Compare planned and observed activity while preserving the distinction between model value and actual results."
      ],
      [
        "governance",
        "Explain assumptions",
        "A nontechnical stakeholder needs to understand what a constraint protects and how it was approved, without having to read a solver formulation."
      ],
      [
        "replenishment",
        "Update the model",
        "Learn why changing acquisition costs motivate longitudinal data collection and controlled parameter revision."
      ],
      [
        "conclusion",
        "Communicate the limits",
        "Explain what a successful calculation solves and what it does not solve: repeatability, changing rules and operational governance."
      ],
      [
        "enterprise",
        "Translate to business",
        "Use the analogous business scenarios to practice explaining why the model is useful in ordinary language."
      ],
      [
        "game",
        "Return to intuition",
        "Finish with a tiny example: the cost of gathering garlic. A good explanation can start here even when the mathematics is sophisticated."
      ]
    ]
  },
  {
    "id": "game",
    "label": "I’m a gamer",
    "short": "Game design",
    "color": "#24675a",
    "soft": "#d7ebdf",
    "desc": "Explore what makes games engaging, from discovery and progression to resource management and repetitive work.",
    "steps": [
      [
        "game",
        "Why gathering matters",
        "As a game designer, what makes an ingredient search satisfying rather than tedious? The garlic example exposes a tension between accessible resources, limited supply and repetitive collection. This is a design hypothesis, not evidence about the developers' intent or measured player engagement."
      ],
      [
        "replenishment",
        "Progression changes the economy",
        "Unlocking a productive source can transform acquisition costs. Consider how changing access and scarcity create new strategic choices."
      ],
      [
        "mathematics",
        "How choices multiply",
        "Combining ingredients creates a large possibility space. The design question is which discovery and decisions are rewarding to explore manually."
      ],
      [
        "optimization",
        "Strategy and automation",
        "What happens when a tool solves the repeated search? Decide which complexity should remain part of the game and which work could be reduced."
      ],
      [
        "execution",
        "Interface friction",
        "A picking list reduces repetitive inventory transfers. Consider whether a quality-of-life feature preserves meaningful choices."
      ],
      [
        "governance",
        "Design rules",
        "Explicit rules can support consistent mechanics and balancing; versioning helps explain why outcomes change."
      ],
      [
        "conclusion",
        "The design trade-off",
        "Enterprise platforms usually reduce administrative complexity. Games may preserve selected complexity deliberately. Test which design choices actually improve engagement."
      ],
      [
        "enterprise",
        "Beyond the game",
        "Compare the same resource and decision problems in business. Other games and alternative design patterns remain a future study."
      ]
    ]
  }
];
const page=location.pathname.split("/").pop().replace(/\.html$/,"");
const param=new URLSearchParams(location.search).get("route");
const route=routes.find(r=>r.id===param)||routes.find(r=>r.id===({founder:"business",executive:"business",operations:"erp",financeworkbook:"money",financeburden:"money",engineers:"math",operationsstart:"erp"})[page])||routes[0];
const main=document.querySelector("main");
if(!main||page==="index"||!page)return;
document.body.classList.toggle("story-route",route.id==="story");
if(page==="optimization"){const tech=route.id==="math"||route.id==="erp";document.body.classList.toggle("optimization-technical",tech);const details=document.querySelector(".optimization-analysis");if(details)details.open=tech;}
if(page==="replenishment"&&(route.id==="math"||route.id==="erp")){const details=document.querySelector(".replenishment-details");if(details)details.open=true;}
const steps=route.steps;const pos=steps.findIndex(s=>s[0]===page);
const href=(id)=>id+".html?route="+encodeURIComponent(route.id);
function el(tag,cls,txt){const node=document.createElement(tag);if(cls)node.className=cls;if(txt)node.textContent=txt;return node;}
function a(txt,url,cls){const node=el("a",cls,txt);node.href=url;return node;}
const footerLink=document.querySelector('footer a[href="review.html"]');if(footerLink)footerLink.href=href("review");
// Keep cross-links inside the selected journey. Data downloads and external links stay unchanged.
for(const link of main.querySelectorAll("a[href]")){const url=link.getAttribute("href");if(/^[a-z]+\.html$/.test(url)&&url!=="index.html")link.href=href(url.replace(".html",""));}
const colors=node=>{node.style.setProperty("--journey-color",route.color);node.style.setProperty("--journey-soft",route.soft);};
if(pos>=0){
 const strip=el("nav","chapter-strip");strip.setAttribute("aria-label","Chapter progress and navigation");colors(strip);
 const head=el("div","chapter-strip-head");head.append(el("p","chapter-strip-heading",route.short+(route.id==="story"?"":" · WIP")+" · "+steps[pos][1]),el("span","chapter-position",(pos+1)+" of "+steps.length));strip.append(head);
 const dots=el("ol","chapter-dots");steps.forEach((step,i)=>{const li=el("li",i<pos?"earlier":"");const link=a(String(i+1),href(step[0]));link.dataset.label=step[1];link.setAttribute("aria-label","Chapter "+(i+1)+": "+step[1]);if(i===pos)link.setAttribute("aria-current","step");li.append(link);dots.append(li);});strip.append(dots);
 const intro=el("div","chapter-intro");const art=el("img","chapter-guide-art");art.src="adventurer-village.svg";art.alt="";art.width=48;art.height=37;intro.append(art,el("p","",steps[pos][2]));strip.append(intro);const context=el("details","chapter-strip-context");const summary=el("summary","","Chapter list");context.append(summary);
 const names=el("ol","chapter-name-list");steps.forEach((s,i)=>{const li=el("li");const link=a(s[1],href(s[0]));if(i===pos)link.setAttribute("aria-current","step");li.append(link);names.append(li);});context.append(names);strip.append(context);main.prepend(strip);
}
const nav=el("nav","chapter-footer");nav.setAttribute("aria-label","Continue reading or switch paths");colors(nav);
const controls=el("div","journey-controls");if(pos>0)controls.append(a("← "+steps[pos-1][1],href(steps[pos-1][0]),"journey-back"));
if(pos<steps.length-1){const next=steps[Math.max(0,pos+1)];controls.append(a("Next: "+next[1]+" →",href(next[0]),"journey-next"));}
if(controls.childElementCount){const advance=el("div","journey-advance");colors(advance);advance.setAttribute("aria-label","Previous and next chapters");advance.append(controls);nav.prepend(advance);}
const switchRow=el("div","journey-switch-row");switchRow.append(a("Switch paths","index.html","journey-switch"));nav.append(switchRow);
const oldPagination=main.querySelector(".pagination");if(oldPagination){oldPagination.replaceWith(nav);}else main.append(nav);
})();
