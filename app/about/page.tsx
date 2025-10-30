import Link from "next/link"
import { Zap, BarChart3, Headphones, Award, Users, TrendingUp, Briefcase } from "lucide-react"

export default function About() {
  const whyChooseUs = [
    {
      title: "AI Automation",
      description:
        "Intelligent automation that learns and adapts to your business needs, saving time and reducing errors.",
      icon: Zap,
    },
    {
      title: "Data Insights",
      description: "Real-time analytics and insights to make informed decisions and optimize your ecommerce strategy.",
      icon: BarChart3,
    },
    {
      title: "24/7 Support",
      description: "Round-the-clock customer support to ensure your business runs smoothly without interruptions.",
      icon: Headphones,
    },
  ]
  const achievements = [
    {
      number: "5+",
      label: "Years of experience",
      icon: Award,
    },
    {
      number: "700+",
      label: "Successful Projects",
      icon: TrendingUp,
    },
    {
      number: "95.5%",
      label: "Happy customers",
      icon: Users,
    },
    {
      number: "100+",
      label: "Industry Partners",
      icon: Briefcase,
    },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container-max text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground text-balance">
            Transforming Visions into Digital Realities
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover the Power of Optiwise – to optimize businesses wisely.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">About Optiwise</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Founded in 2019 by Kanhaiya Soni and Manish Singh, Optiwise is a dynamic venture under Techneer Ventures
                Pvt. Ltd. Based in Indore, we specialize in e-commerce, digital marketing, and website design and
                development.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Our journey began with a simple mission: to optimize businesses wisely. In just a few short years, we
                have successfully partnered with over 100+ clients, helping them elevate their digital presence and
                achieve significant growth.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our rapid expansion into the e-commerce space is a testament to our commitment to delivering
                high-quality, impactful solutions.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary to-blue-600 rounded-lg h-80 flex items-center justify-center text-white shadow-lg">
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">100+</div>
                <p className="text-lg font-medium">Successful Client Partnerships</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="bg-secondary/30 border border-border p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-foreground">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                Empowering businesses to thrive in the digital age through innovative solutions and strategic expertise,
                ensuring growth and success in the ever-evolving e-commerce landscape.
              </p>
            </div>
            <div className="bg-secondary/30 border border-border p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-foreground">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the leading catalyst for digital transformation, delivering unparalleled e-commerce, digital
                marketing, and web development services, and setting new standards of excellence in the industry.
              </p>
            </div>
          </div>

          {/* Quote */}
          <div className="text-center py-12 border-y border-border">
            <p className="text-2xl font-semibold text-primary italic">"Simplifying eCommerce for every seller."</p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary/30">
        <div className="container-max">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Our Contributions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, i) => {
              const IconComponent = achievement.icon
              return (
                <div
                  key={i}
                  className="bg-card border border-border p-8 rounded-lg text-center hover:shadow-lg hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="mb-4 inline-block p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    <IconComponent size={28} className="text-primary" />
                  </div>
                  <div className="text-4xl font-bold text-primary mb-2">{achievement.number}</div>
                  <p className="text-muted-foreground font-medium">{achievement.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-background">
        <div className="container-max">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Why Choose Optiwise?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, i) => {
              const IconComponent = item.icon
              return (
                <div
                  key={i}
                  className="bg-card border border-border p-8 rounded-lg hover:shadow-lg hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="mb-4 inline-block p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    <IconComponent size={28} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Ready to Transform Your Business?</h2>
          <p className="text-lg mb-8 opacity-90">Join hundreds of successful ecommerce businesses using Optiwise</p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-white text-primary rounded-lg font-bold hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </main>
  )
}
