import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { Mail, Github, Linkedin, Youtube, ExternalLink, Play } from "lucide-react";
import { useState } from "react";


export default function Home() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: projects } = trpc.projects.list.useQuery();
  const contactMutation = trpc.contact.submit.useMutation();

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await contactMutation.mutateAsync(formData);
      alert("Your message has been sent successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      alert("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {APP_LOGO && <img src={APP_LOGO} alt="Logo" className="h-8 w-8" />}
            <span className="font-bold text-lg text-slate-900">{APP_TITLE}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#projects" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              Projects
            </a>
            <a href="#skills" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              Skills
            </a>
            <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section with Introduction */}
      <section className="container max-w-6xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold text-slate-900 mb-6">MD ARIFUL ISLAM</h1>
            <p className="text-xl text-slate-600 mb-4">Digital Marketing & Creative Professional</p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              A dedicated and detail-oriented professional with strong expertise in digital marketing, graphic design, and video editing. Skilled in creating visually appealing content and managing projects efficiently to meet deadlines.
            </p>
            <div className="flex gap-4">
              <Button className="bg-blue-600 hover:bg-blue-700">Get In Touch</Button>
              <Button variant="outline">View CV</Button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-1">
              <div className="bg-slate-900 rounded-lg aspect-video flex items-center justify-center">
                <div className="text-center">
                  <Play className="w-16 h-16 text-white mx-auto mb-4" />
                  <p className="text-white text-sm">Introduction Video</p>
                  <p className="text-slate-400 text-xs mt-2">Demo Link</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-slate-100 py-20">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured Projects</h2>
          <p className="text-slate-600 mb-12">Showcasing my work in digital marketing, content creation, and creative design</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* YouTube Channel Project */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>YouTube Channel Management</CardTitle>
                <CardDescription>Personal Brand & Content Creation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-200 rounded-lg aspect-video flex items-center justify-center mb-4">
                  <Youtube className="w-12 h-12 text-red-600" />
                </div>
                <p className="text-slate-600 text-sm mb-4">
                  Managing a personal YouTube channel showcasing creative skills in real projects. Applying digital marketing, SEO, and content creation strategies.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Visit
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Play className="w-4 h-4 mr-2" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Graphic Design Project */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>Graphic Design Portfolio</CardTitle>
                <CardDescription>Visual Content Creation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-br from-pink-400 to-purple-500 rounded-lg aspect-video flex items-center justify-center mb-4">
                  <span className="text-white text-2xl font-bold">Design</span>
                </div>
                <p className="text-slate-600 text-sm mb-4">
                  Creating visually appealing graphics using Canva, Photoshop, and Illustrator. Specializing in social media content and branding materials.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Play className="w-4 h-4 mr-2" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Video Editing Project */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>Video Editing & Production</CardTitle>
                <CardDescription>Content & Media Editing</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-800 rounded-lg aspect-video flex items-center justify-center mb-4">
                  <Play className="w-12 h-12 text-white" />
                </div>
                <p className="text-slate-600 text-sm mb-4">
                  Professional video editing using CapCut and Premiere Pro. Creating engaging video content for social media and marketing campaigns.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Play className="w-4 h-4 mr-2" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-slate-900 mb-12">Skills & Expertise</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Digital Marketing", skills: ["Social Media Management", "SEO", "Online Advertising"] },
              { title: "Graphic Design", skills: ["Canva", "Photoshop", "Illustrator"] },
              { title: "Video Editing", skills: ["CapCut", "Premiere Pro", "Content Creation"] },
              { title: "Office Suite", skills: ["Microsoft Word", "Excel", "PowerPoint"] },
              { title: "Web Design", skills: ["WordPress", "Web Design", "Layout Design"] },
              { title: "Soft Skills", skills: ["Problem Solving", "Analytical Thinking", "Project Management"] },
            ].map((skillGroup) => (
              <Card key={skillGroup.title}>
                <CardHeader>
                  <CardTitle className="text-lg">{skillGroup.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {skillGroup.skills.map((skill) => (
                      <div key={skill} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full" />
                        <span className="text-slate-600">{skill}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-slate-900 text-white py-20">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-slate-300 mb-12">Have a project in mind? Let's collaborate and create something amazing together.</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="flex gap-4">
                <Mail className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <a href="mailto:mdarifulislamaak360@gmail.com" className="text-slate-300 hover:text-white">
                    mdarifulislamaak360@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Youtube className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">YouTube</h3>
                  <a href="https://www.youtube.com/@AKARIFUL2" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white">
                    @AKARIFUL2
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Linkedin className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Connect</h3>
                  <p className="text-slate-300">Available for freelance projects and collaborations</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                placeholder="Your Name"
                name="name"
                value={formData.name}
                onChange={handleFormChange}
                required
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
              <Input
                type="email"
                placeholder="Your Email"
                name="email"
                value={formData.email}
                onChange={handleFormChange}
                required
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
              <Input
                placeholder="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleFormChange}
                required
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
              <Textarea
                placeholder="Your Message"
                name="message"
                value={formData.message}
                onChange={handleFormChange}
                required
                rows={5}
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
              <Button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-700">
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8">
        <div className="container max-w-6xl mx-auto px-4 text-center">
          <p>&copy; 2024 MD ARIFUL ISLAM. All rights reserved.</p>
          <p className="text-sm mt-2">Digital Marketing & Creative Professional</p>
        </div>
      </footer>
    </div>
  );
}

