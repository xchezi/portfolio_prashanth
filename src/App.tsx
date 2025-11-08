import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-800">Prashanth B</h1>
            <div className="flex gap-6">
              <a href="#about" className="text-slate-600 hover:text-slate-900 transition">About</a>
              <a href="#skills" className="text-slate-600 hover:text-slate-900 transition">Skills</a>
              <a href="#education" className="text-slate-600 hover:text-slate-900 transition">Education</a>
              <a href="#projects" className="text-slate-600 hover:text-slate-900 transition">Projects</a>
              <a href="#contact" className="text-slate-600 hover:text-slate-900 transition">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-16">
        <section id="about" className="mb-24">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <div className="flex flex-col md:flex-row gap-8 items-center">

              <div className="flex-1 text-center md:text-left">
                <h2 className="text-4xl font-bold text-slate-900 mb-3">Prashanth B</h2>
                <p className="text-xl text-slate-600 mb-4">Computer Science Student & Aspiring Developer</p>
                <p className="text-slate-700 leading-relaxed mb-6">
                  A motivated and responsible computer science student pursuing Diploma and B.E. degrees.
                  Fast learner eager to gain first work experience with strong foundations in problem-solving,
                  adaptability, communication, and networking. Committed to delivering orderly and efficient solutions.
                </p>
                <div className="flex gap-4 justify-center md:justify-start">
                  <a
                    href="https://www.linkedin.com/in/prashanth-balaji-43b7a4303"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition"
                  >
                    <Linkedin size={20} />
                    LinkedIn
                  </a>
                  <a
                    href="https://github.com/Prashanth5027"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition"
                  >
                    <Github size={20} />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="mb-24">
          <h3 className="text-3xl font-bold text-slate-900 mb-8">Skills</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-md p-8">
              <h4 className="text-xl font-semibold text-slate-800 mb-4">Programming Languages</h4>
              <div className="flex flex-wrap gap-3">
                {['Python', 'HTML & CSS', 'SQL', 'Java'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md p-8">
              <h4 className="text-xl font-semibold text-slate-800 mb-4">Core Competencies</h4>
              <div className="flex flex-wrap gap-3">
                {['Problem Solving', 'Adaptability', 'Communication', 'Networking'].map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="mb-24">
          <h3 className="text-3xl font-bold text-slate-900 mb-8">Education</h3>
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-md p-8 border-l-4 border-slate-700">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-semibold text-slate-800">B.E. Computer Science and Engineering</h4>
                <span className="text-slate-600 font-medium">2024 - 2027</span>
              </div>
              <p className="text-slate-600">Easwari Engineering College</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-8 border-l-4 border-slate-600">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-semibold text-slate-800">Diploma in Computer Engineering</h4>
                <span className="text-slate-600 font-medium">2021 - 2024</span>
              </div>
              <p className="text-slate-600">Panimalar Polytechnic College</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-8 border-l-4 border-slate-500">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-semibold text-slate-800">SSLC</h4>
                <span className="text-slate-600 font-medium">2020</span>
              </div>
              <p className="text-slate-600">Montfort Matric HR Sec School, Chennai</p>
            </div>
          </div>
        </section>

        <section id="experience" className="mb-24">
          <h3 className="text-3xl font-bold text-slate-900 mb-8">Experience</h3>
          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="text-center">
              <p className="text-lg text-slate-700 mb-2">
                <span className="font-semibold">Fresher</span> - Eager to Begin Professional Journey
              </p>
              <p className="text-slate-600">
                Ready to apply academic knowledge and contribute to innovative projects while gaining valuable industry experience.
              </p>
            </div>
          </div>
        </section>

        <section id="projects" className="mb-24">
          <h3 className="text-3xl font-bold text-slate-900 mb-8">Featured Project</h3>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex justify-between items-start mb-4">
              <h4 className="text-2xl font-semibold text-slate-800">Malicious URL Detection</h4>
              <ExternalLink className="text-slate-400" size={24} />
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              {['Python', 'Scikit-learn', 'Machine Learning', 'NLP'].map((tech) => (
                <span key={tech} className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">
                  {tech}
                </span>
              ))}
            </div>
            <p className="text-slate-700 leading-relaxed mb-4">
              Built a machine learning model that classifies URLs as malicious or benign using natural language
              processing and statistical features. The project achieved 95% accuracy through Random Forest algorithm
              and comprehensive feature optimization techniques.
            </p>
            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm text-slate-600">
                <span className="font-semibold">Key Achievement:</span> 95% Classification Accuracy
              </p>
            </div>
          </div>
        </section>

        <section id="hobbies" className="mb-24">
          <h3 className="text-3xl font-bold text-slate-900 mb-8">Hobbies & Interests</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Photography', description: 'Capturing moments and perspectives' },
              { name: 'Photo & Video Editing', description: 'Creating visual stories' },
              { name: 'Badminton', description: 'Staying active and competitive' }
            ].map((hobby) => (
              <div key={hobby.name} className="bg-white rounded-xl shadow-md p-6 text-center">
                <h4 className="text-lg font-semibold text-slate-800 mb-2">{hobby.name}</h4>
                <p className="text-slate-600 text-sm">{hobby.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mb-16">
          <h3 className="text-3xl font-bold text-slate-900 mb-8">Get In Touch</h3>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <p className="text-slate-700 text-center mb-6">
              I'm always open to discussing new opportunities, collaborations, or just connecting with fellow tech enthusiasts.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <a
                href="mailto:prashanthbalaji666@gmail.com"
                className="flex items-center gap-2 px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition"
              >
                <Mail size={20} />
                prashanthbalaji666@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/prashanth-balaji-43b7a4303"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 border-2 border-slate-800 text-slate-800 rounded-lg hover:bg-slate-800 hover:text-white transition"
              >
                <Linkedin size={20} />
                Connect on LinkedIn
              </a>
              <a
                href="https://github.com/Prashanth5027"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 border-2 border-slate-800 text-slate-800 rounded-lg hover:bg-slate-800 hover:text-white transition"
              >
                <Github size={20} />
                View GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-300 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p>© 2025 Prashanth B. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
