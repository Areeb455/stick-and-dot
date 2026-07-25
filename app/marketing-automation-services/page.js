'use client'

export default function MarketingAutomation() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 bg-white relative">
      <div className="container mx-auto max-w-5xl">

        {/* Hero Section */}
        <div className="text-center mb-20 animate-fade-in-scale">
          <span className="text-xs text-gray-500 font-bold uppercase tracking-widest bg-gray-100 px-3 py-1.5 rounded-full">
            Our Offerings
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black gradient-text mt-4 mb-6">
            Marketing Automation
          </h1>
          <p className="text-xl sm:text-2xl font-bold text-gray-800 max-w-3xl mx-auto leading-relaxed mb-6">
            Stop Chasing Leads; Let Our Marketing Automation Do the Work
          </p>
          <div className="w-96 max-w-full h-1.5 bg-gradient-to-r from-transparent via-black to-transparent mx-auto mb-3"></div>
          <div className="w-96 max-w-full h-0.5 bg-gradient-to-r from-transparent via-black/40 to-transparent mx-auto mb-10"></div>
          
          <div className="glass-dark p-8 md:p-10 rounded-2xl max-w-4xl mx-auto hover-lift">
            <p className="text-lg md:text-xl leading-relaxed text-gray-700 text-justify">
              Handling leads manually introduces various systemic roadblocks and hinders your scalability. 
              Stick &amp; Dot delivers an integrated marketing automation suite for inbound lead capture, 
              prospect data extraction and cold outreach sequencing. Your team's time goes entirely to 
              conversion activities that generate revenue.
            </p>
          </div>
        </div>

        {/* The Problem Section */}
        <div className="mb-20 animate-fade-in-up stagger-1">
          <div className="glass-dark text-black p-8 md:p-12 rounded-3xl relative overflow-hidden hover-lift shadow-xl">
            <div className="relative z-10 max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-black mb-6 text-black tracking-tight">
                The Problem with Manual Lead Handling
              </h2>
              <div className="space-y-4 text-gray-700 text-base md:text-lg leading-relaxed">
                <p>
                  The majority of sales teams sacrifice operational windows every week to repetitive and low-impact workflows when they should be deploying systems that increase their productivity. Instead of leveraging variable-driven personalisation engines, resources are underutilised in manually triaging inbound queries, aggregating lead data from disconnected web platforms, and engineering cold pitches.
                </p>
                <p>
                  These processes introduce massive opportunity costs to high-value selling time, degrade your inbound response velocity, and severely restrict your pipeline throughput.
                </p>
                <p className="border-l-4 border-black/20 pl-4 py-2 italic bg-black/5 rounded-r-lg text-black">
                  The result: Down-funnel conversion rates drop due to compounding lead latency data degradation. Programmatic outreach remains unscaled, and pipeline throughput hits a hard ceiling behind high-friction manual tasks. The root cause is a system architecture constraint rather than a human bandwidth limitation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Suite Overview Section */}
        <div className="mb-20 animate-fade-in-up stagger-2">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black gradient-text mb-4">
              The Stick &amp; Dot Marketing Automation Suite
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Stick &amp; Dot's marketing automation suite eliminates friction from the two biggest bottlenecks in outbound sales lead response and prospect outreach, allowing your team to focus exclusively on down-funnel conversion activities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-dark p-8 md:p-10 rounded-2xl hover-lift group">
              <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center text-xl font-bold mb-6 group-hover:scale-110 transition-transform">
                💬
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">
                AI Sales Chatbots &amp; Conversational AI
              </h3>
              <p className="text-gray-700 leading-relaxed text-base">
                Autonomous conversational interfaces engineered for persistent, round-the-clock lead qualification and native calendar integration across disparate messaging channels.
              </p>
            </div>

            <div className="glass-dark p-8 md:p-10 rounded-2xl hover-lift group">
              <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center text-xl font-bold mb-6 group-hover:scale-110 transition-transform">
                📊
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">
                B2B Data Extraction &amp; Customised Outreach
              </h3>
              <p className="text-gray-700 leading-relaxed text-base">
                Automated extraction of real-time market intent data, routed instantly into variable-driven pitching workflows to eliminate manual prospecting bottlenecks.
              </p>
            </div>
          </div>
        </div>

        {/* Deep Dives Section */}
        <div className="space-y-12 mb-20 animate-fade-in-up stagger-3">
          {/* Chatbots Detail */}
          <div className="glass-dark p-8 md:p-12 rounded-2xl hover-lift">
            <div className="grid md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-1">
                <h3 className="text-2xl md:text-3xl font-black text-black mb-4">
                  Lead Response Chatbots
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  Our AI sales chatbots parse and respond to inbound queries across websites, messaging platforms and social channels 24/7, automating lead qualification, eliminating inbox management and reducing speed-to-lead to zero.
                </p>
              </div>
              <div className="md:col-span-2 bg-white/50 p-6 md:p-8 rounded-xl border border-black/5">
                <h4 className="font-bold text-black uppercase tracking-wider text-xs mb-4">Key Benefits</h4>
                <ul className="space-y-3">
                  {[
                    "Eliminates manual inbox monitoring",
                    "Reduces speed-to-lead to zero",
                    "Scales lead qualification without adding headcount"
                  ].map((benefit, i) => (
                    <li key={i} className="flex items-center text-gray-800 font-medium">
                      <span className="w-2.5 h-2.5 bg-black rounded-full mr-3.5 flex-shrink-0"></span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Business Data Detail */}
          <div className="glass-dark p-8 md:p-12 rounded-2xl hover-lift">
            <div className="grid md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-1">
                <h3 className="text-2xl md:text-3xl font-black text-black mb-4">
                  Business Data Extraction &amp; Pitch Gen
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  Our platforms extract firmographic and contact data from public sources and structure it automatically. The data routes directly into a pitch generation system that builds and delivers a hyper-personalised message for each prospect. Research hours drop to zero, and outreach volume scales without manual input.
                </p>
              </div>
              <div className="md:col-span-2 bg-white/50 p-6 md:p-8 rounded-xl border border-black/5">
                <h4 className="font-bold text-black uppercase tracking-wider text-xs mb-4">Key Benefits</h4>
                <ul className="space-y-3">
                  {[
                    "Eliminates manual prospect research",
                    "Removes copy drafting from your team's workload",
                    "Scales outreach volume independent of headcount"
                  ].map((benefit, i) => (
                    <li key={i} className="flex items-center text-gray-800 font-medium">
                      <span className="w-2.5 h-2.5 bg-black rounded-full mr-3.5 flex-shrink-0"></span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Why Stick & Dot? */}
        <div className="mb-20 animate-fade-in-up stagger-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black gradient-text mb-4">
              Why Stick &amp; Dot?
            </h2>
            <p className="text-gray-600 text-lg">
              Unlock scaling limits through automated infrastructure
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Two Capabilities, One Pipeline",
                desc: "Lead response, data extraction and outbound execution run as a single connected system. Every component feeds the next."
              },
              {
                title: "Fully Autonomous Execution",
                desc: "Post-configuration, the system runs persistently; inbox monitoring, list assembly, and copy drafting are removed entirely from your team's workload."
              },
              {
                title: "Scales Without Headcount",
                desc: "Stick & Dot removes the volume ceiling that manual processes create, thereby expanding weekly outreach independent of team size."
              },
              {
                title: "Configured to Your Business",
                desc: "Chatbot logic, extraction parameters and pitch templates are built around your industry, offerings and target audience."
              }
            ].map((item, index) => (
              <div key={index} className="glass-dark p-6 rounded-xl hover-lift">
                <h4 className="font-bold text-lg text-black mb-3 border-b border-black/10 pb-2">
                  {item.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Who Is It For? */}
        <div className="mb-20 animate-fade-in-up stagger-5">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black gradient-text mb-4">
              Who Is It For?
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Stick &amp; Dot is engineered for B2B enterprises requiring consistent outbound campaign volume and rapid inbound response velocities but facing structural capacity bounds under manual management.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Resource-Constrained Sales Teams",
                desc: "Organisations redirecting labour hours away from raw list assembly and inbox triage back into active sales conversations."
              },
              {
                title: "High-Volume Inbound Operations",
                desc: "High incoming query traffic spikes cause compounding speed-to-lead latency. This software eliminates those response backlogs."
              },
              {
                title: "Programmatic B2B Agencies",
                desc: "Professional service firms executing multi-channel outbound campaigns at scale without manual database construction."
              },
              {
                title: "Lean & Founder-Led Teams",
                desc: "Early-stage operations running outbound business development pipelines without a dedicated SDR infrastructure."
              },
              {
                title: "Asynchronous Scaling Initiatives",
                desc: "Enterprises driving campaign throughput past standard capacity limits without expanding their payroll footprint."
              }
            ].map((target, index) => (
              <div key={index} className="glass-dark p-8 rounded-xl hover-lift">
                <h4 className="font-bold text-lg text-black mb-3">
                  {target.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {target.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-20 animate-fade-in-up stagger-6">
          <div className="max-w-3xl mx-auto glass-dark p-8 md:p-12 rounded-3xl border border-black/10 text-center hover-lift relative overflow-hidden">
            <span className="text-4xl text-black/20 font-serif absolute top-4 left-6">“</span>
            <span className="text-4xl text-black/20 font-serif absolute bottom-2 right-6">”</span>
            <p className="text-xl md:text-2xl italic font-serif text-gray-800 leading-relaxed mb-6 relative z-10">
              I have worked with Stick &amp; Dot for my business development needs, and the automation solution they built has been genuinely helpful for my profession, both as a laser scanning professional and an SEO expert.
            </p>
            <div className="w-12 h-0.5 bg-black mx-auto mb-4"></div>
            <p className="font-bold text-black text-lg tracking-wider">— Daman</p>
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <div className="mb-20 animate-fade-in-up stagger-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black gradient-text mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: "How does the setup work?",
                a: "Setup runs through your existing channels. We connect an embed code to your website and link your social and messaging accounts directly. You do not handle any technical configuration. Stick & Dot manages the full setup."
              },
              {
                q: "What is the pricing for these services?",
                a: "Pricing depends on what you need. Chatbot scope, data volume and outreach scale all change the final number. Get in touch, and we will send a quote built around your setup."
              },
              {
                q: "Is the chatbot generic, or customised for different industries?",
                a: "We build each chatbot around your industry, services and the questions your customers actually ask. We do not deploy a generic bot across clients."
              }
            ].map((faq, index) => (
              <details key={index} className="glass-dark p-6 rounded-xl hover-lift group cursor-pointer" open={index === 0}>
                <summary className="font-bold text-lg text-black flex justify-between items-center list-none select-none">
                  <span>{faq.q}</span>
                  <span className="transform group-open:rotate-180 transition-transform duration-300">▼</span>
                </summary>
                <p className="text-gray-600 text-base mt-4 leading-relaxed pl-1">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-br from-black to-gray-800 text-white p-10 md:p-16 rounded-3xl shadow-2xl relative overflow-hidden animate-fade-in-up stagger-6">
          <div className="absolute inset-0 bg-white/5 backdrop-blur-sm"></div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
              Ready to Optimise Your Sales Infrastructure?
            </h2>
            <p className="text-lg text-gray-300 mb-10 leading-relaxed">
              Eliminate the misallocation of high-value human capital on deterministic operational workflows. Stick &amp; Dot automates inbound query triage, prospect record aggregation, and campaign transmission pipelines, enabling your revenue-generating sales architecture to operate entirely independent of manual operational constraints.
            </p>
            <a
              href="mailto:yusuf@stickanddot.com"
              className="inline-flex items-center px-12 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-xl button"
            >
              Get in Touch
              <svg className="w-5 h-5 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}
