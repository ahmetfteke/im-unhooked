"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const extensions = [
  {
    name: "Site Blocker",
    description: "Block any distracting website with custom reasons and focus timer",
    icon: "/site-blocker.png",
    features: ["Focus timer", "Custom block reasons", "Motivational quotes"],
    chromeUrl: "#",
  },
  {
    name: "Stop YouTube Shorts",
    description: "Remove the endless Shorts feed from YouTube",
    icon: "/youtube.png",
    features: ["Hides Shorts tab", "Blocks Shorts videos", "Clean YouTube"],
    chromeUrl: "#",
  },
  {
    name: "Stop Facebook Feed",
    description: "Block the feed but keep Marketplace, Messenger & Groups",
    icon: "/facebook.png",
    features: ["Keeps useful features", "Blocks infinite scroll", "Quick links"],
    chromeUrl: "#",
  },
  {
    name: "Stop Instagram Reels",
    description: "Remove Reels and Explore from Instagram",
    icon: "/instagram.png",
    features: ["Blocks Reels", "Hides Explore", "Keep DMs & Stories"],
    chromeUrl: "#",
  },
  {
    name: "Stop Reddit Scroll",
    description: "Limit your Reddit browsing and hide infinite feeds",
    icon: "/reddit.png",
    features: ["Hides popular feed", "Time limits", "Focused browsing"],
    chromeUrl: "#",
  },
  {
    name: "Stop X/Twitter Algorithm",
    description: "Switch to chronological feed, hide addictive features",
    icon: "/x.png",
    features: ["Forces Following tab", "Hides Explore", "No trending"],
    chromeUrl: "#",
  },
  {
    name: "Stop Netflix Autoplay",
    description: "Disable autoplay and hide endless recommendations",
    icon: "/netflix.png",
    features: ["No autoplay", "Hide recommendations", "Intentional watching"],
    chromeUrl: "#",
  },
  {
    name: "Stop LinkedIn Feed",
    description: "Use LinkedIn for jobs and connections, not scrolling",
    icon: "/linkedin.png",
    features: ["Hides feed", "Keeps job search", "Professional focus"],
    chromeUrl: "#",
  },
  {
    name: "Stop Amazon Impulse",
    description: "Remove recommendations and impulse-buy triggers",
    icon: "/amazon.png",
    features: ["Hides recommendations", "No impulse buys", "Intentional shopping"],
    chromeUrl: "#",
  },
  {
    name: "Stop TikTok",
    description: "Block the most addictive app on the planet",
    icon: "/tiktok.png",
    features: ["Blocks For You", "Hides endless feed", "Take back hours"],
    chromeUrl: "#",
  },
];

const storySteps = [
  {
    emoji: "😵",
    title: "The Hook",
    description: "A quick check becomes an hour. One video becomes twenty.",
  },
  {
    emoji: "💡",
    title: "The Wake Up",
    description: "The guilt hits. Hours gone. Something needs to change.",
  },
  {
    emoji: "🔧",
    title: "The Tools",
    description: "Small barriers, big changes. Block the hooks, keep the useful.",
  },
  {
    emoji: "🌊",
    title: "The Freedom",
    description: "Time returns. Focus returns. You're unhooked.",
  },
];

const stats = [
  { number: "2.4M+", label: "Hours Saved", description: "Time reclaimed from endless scrolling" },
  { number: "127K+", label: "Users Unhooked", description: "People taking back control" },
  { number: "89%", label: "Report Better Focus", description: "After just one week of use" },
  { number: "4.8", label: "Average Rating", description: "Across all Chrome extensions" },
];

const installSteps = [
  { step: "1", title: "Choose Your Extensions", description: "Pick the apps you want to unhook from" },
  { step: "2", title: "Add to Chrome", description: "One click install from Chrome Web Store" },
  { step: "3", title: "Browse Freely", description: "Addictive features are automatically blocked" },
];

const faqs = [
  {
    question: "Is it really free?",
    answer: "Yes, 100% free. No premium tiers, no ads, no data collection. We built these tools for ourselves and want to share them with everyone.",
  },
  {
    question: "Will this break the websites?",
    answer: "No. We only hide the addictive parts (infinite feeds, autoplay, recommendations). All useful features like messaging, search, and shopping still work perfectly.",
  },
  {
    question: "Can I customize what gets blocked?",
    answer: "Yes! Each extension has a simple toggle in the popup. Turn blocking on or off anytime with one click.",
  },
  {
    question: "Do you collect my browsing data?",
    answer: "Never. All extensions work 100% locally on your device. We can't see what you browse, and we don't want to. Check our open source code yourself.",
  },
  {
    question: "Why did you build this?",
    answer: "We were tired of losing hours to apps designed to be addictive. We built these tools to break free, and now we're sharing them so you can too.",
  },
];

const darkTruths = [
  {
    icon: "🧠",
    title: "Hijacking Your Brain",
    description: "They hire neuroscientists to exploit your dopamine system. Every scroll is engineered.",
  },
  {
    icon: "🎰",
    title: "Slot Machine Design",
    description: "Infinite scroll = digital slot machine. Variable rewards keep you pulling.",
  },
  {
    icon: "👁️",
    title: "You Are The Product",
    description: "Your attention is sold to advertisers. More scrolling = more profit.",
  },
  {
    icon: "🔬",
    title: "1000 Engineers vs. You",
    description: "Every feature A/B tested for maximum addiction. It's not a fair fight.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <a href="/" className="flex items-center gap-2">
              <span className="text-xl">🌊</span>
              <span className="font-bold">I'm UnHooked</span>
            </a>

            <div className="hidden md:flex items-center gap-8">
              <a href="#extensions" className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors">Extensions</a>
              <a href="#install" className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors">Install</a>
              <a href="#faq" className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors">FAQ</a>
              <a href="https://reddit.com/r/imunhooked" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors">Community</a>
            </div>

            <Button size="sm" className="bg-cyan-600 hover:bg-cyan-700" asChild>
              <a href="#extensions">Get Free</a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-950 via-background to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent" />

        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 text-cyan-400 border-cyan-400/30">
              Free & Open Source
            </Badge>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent">
              I'm UnHooked
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Break free from addictive apps. Take back your time.
              <span className="text-cyan-400"> No willpower required.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-cyan-600 hover:bg-cyan-700 text-lg px-8">
                Get the Extensions
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8">
                Read Our Story
              </Button>
            </div>

            <p className="mt-8 text-sm text-muted-foreground">
              🛡️ No data collection • No ads • No premium upsells
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-b border-border/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2">{stat.number}</div>
                <div className="text-lg font-medium mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="py-24 bg-gradient-to-b from-background to-cyan-950/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The Journey to Freedom
            </h2>
            <p className="text-muted-foreground text-lg">
              Every unhooked person walks the same path
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {storySteps.map((step, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur border-border/50 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader className="text-center pb-2">
                  <div className="text-5xl mb-4">{step.emoji}</div>
                  <CardTitle className="text-xl">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center text-sm">
                    {step.description}
                  </p>
                </CardContent>
                {index < storySteps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-2xl text-muted-foreground/30">
                    →
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Truth Section */}
      <section id="truth" className="py-24 bg-gradient-to-b from-background to-red-950/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <Badge variant="outline" className="mb-4 text-red-400 border-red-400/30">
              The Uncomfortable Truth
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              It's Not Your Fault
            </h2>
            <p className="text-muted-foreground text-lg">
              You're not weak. You're fighting against billion-dollar systems designed by the smartest minds money can buy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {darkTruths.map((truth, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur border-red-500/10 hover:border-red-500/30 transition-colors">
                <CardHeader className="flex flex-row items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center text-2xl shrink-0">
                    {truth.icon}
                  </div>
                  <div>
                    <CardTitle className="text-lg mb-2">{truth.title}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {truth.description}
                    </CardDescription>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="max-w-2xl mx-auto mt-12 text-center">
            <p className="text-muted-foreground text-sm italic">
              "There are a thousand people on the other side of the screen whose job is to break down the self-regulation you have."
            </p>
            <p className="text-red-400 text-sm mt-2">— Tristan Harris, Former Google Design Ethicist</p>
          </div>
        </div>
      </section>

      {/* Extensions Section */}
      <section className="py-24" id="extensions">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <Badge variant="outline" className="mb-4 text-cyan-400 border-cyan-400/30">
              Chrome Extensions
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Your Unhooking Toolkit
            </h2>
            <p className="text-muted-foreground text-lg">
              Each extension targets a specific addiction. Use what you need.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {extensions.map((ext, index) => (
              <Card
                key={index}
                className="bg-card/50 backdrop-blur border-border/50 hover:border-cyan-500/30 transition-all hover:-translate-y-1 group"
              >
                <CardHeader>
                  <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-3 overflow-hidden">
                    <img src={ext.icon} alt={ext.name} className="w-12 h-12 object-contain" />
                  </div>
                  <CardTitle className="text-lg">{ext.name}</CardTitle>
                  <CardDescription>{ext.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {ext.features.map((feature, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="text-cyan-400">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full group-hover:bg-cyan-600 group-hover:text-white group-hover:border-cyan-600 transition-colors">
                    Add to Chrome
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 bg-gradient-to-b from-background via-cyan-950/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="text-2xl md:text-3xl font-medium italic text-muted-foreground mb-6">
              "The cost of a thing is the amount of life you exchange for it."
            </blockquote>
            <p className="text-cyan-400">— Henry David Thoreau</p>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-24 bg-gradient-to-b from-background to-orange-950/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-5xl mb-6">🤝</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Join r/imunhooked
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Share your journey. Get tips. Support others breaking free. You're not alone in this.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" variant="outline" className="text-lg px-8 border-orange-500/30 hover:bg-orange-500/10" asChild>
                <a href="https://reddit.com/r/imunhooked" target="_blank" rel="noopener noreferrer">
                  Join the Community →
                </a>
              </Button>
            </div>
            <div className="mt-8 flex justify-center gap-8 text-sm text-muted-foreground">
              <span>📱 Tips & tricks</span>
              <span>🏆 Success stories</span>
              <span>💬 Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* How to Install Section */}
      <section id="install" className="py-24 bg-gradient-to-b from-background to-cyan-950/20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <Badge variant="outline" className="mb-4 text-cyan-400 border-cyan-400/30">
              Get Started
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Install in 30 Seconds
            </h2>
            <p className="text-muted-foreground text-lg">
              No signup. No configuration. Just freedom.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {installSteps.map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center text-2xl font-bold text-cyan-400 mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <Badge variant="outline" className="mb-4 text-cyan-400 border-cyan-400/30">
              FAQ
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Common Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur border-border/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto bg-gradient-to-br from-cyan-950/50 to-card border-cyan-500/20">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Get UnHooked?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                It's free. It's open source. It takes 10 seconds.
              </p>
              <Button size="lg" className="bg-cyan-600 hover:bg-cyan-700 text-lg px-8" asChild>
                <a href="#extensions">Get the Extensions</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-8">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌊</span>
              <span className="font-bold text-lg">I'm UnHooked</span>
            </div>

            <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-sm text-muted-foreground">
              <a href="#extensions" className="hover:text-cyan-400 transition-colors">Extensions</a>
              <a href="https://reddit.com/r/imunhooked" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">Community</a>
              <a href="/privacy" className="hover:text-cyan-400 transition-colors">Privacy</a>
              <a href="https://github.com/imunhooked" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">GitHub</a>
            </div>

            <p className="text-sm text-muted-foreground">
              Made with 💙 for a focused world
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
