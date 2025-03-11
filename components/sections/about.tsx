"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { Brain, Code2, Database, Globe, Layout, Server } from "lucide-react";

const skills = [
  { name: "Frontend Development", level: 95, icon: Layout },
  { name: "Backend Development", level: 90, icon: Server },
  { name: "Database Management", level: 85, icon: Database },
  { name: "UI/UX Design", level: 80, icon: Brain },
  { name: "API Development", level: 92, icon: Globe },
  { name: "System Architecture", level: 88, icon: Code2 },
];

const technologies = [
  "React", "Next.js", "TypeScript", "Node.js", "Python",
  "PostgreSQL", "MongoDB", "Docker", "AWS", "GraphQL",
  "Tailwind CSS", "Redux", "Express.js", "Git", "REST APIs"
];

export function About() {
  return (
    <section id="about" className="py-20 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] -z-10" />
      <div className="absolute inset-0 bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_50%,black)]" />
      
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <Card className="p-6 bg-card/50 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">Who I Am</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm a passionate Full Stack Developer with over 5 years of experience in crafting digital solutions. My journey in tech started with a curiosity about how things work on the web, which evolved into a career building robust and scalable applications.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I specialize in creating user-centric applications that not only look great but also perform exceptionally well. My approach combines technical expertise with creative problem-solving to deliver solutions that exceed expectations.
              </p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-4">Experience</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium">Senior Full Stack Developer</h4>
                  <p className="text-muted-foreground">TechCorp Inc. • 2020 - Present</p>
                </div>
                <div>
                  <h4 className="font-medium">Full Stack Developer</h4>
                  <p className="text-muted-foreground">WebSolutions Ltd. • 2018 - 2020</p>
                </div>
                <div>
                  <h4 className="font-medium">Frontend Developer</h4>
                  <p className="text-muted-foreground">DigitalCraft Agency • 2016 - 2018</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Skills & Technologies */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <Card className="p-6 bg-card/50 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-6">Core Skills</h3>
              <div className="space-y-6">
                {skills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Icon className="h-5 w-5 text-primary" />
                          <span className="font-medium">{skill.name}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  );
                })}
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-6">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}