import Image from 'next/image'

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-8">About Me</h1>

        <div className="glass rounded-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0 mx-auto md:mx-0">
              <Image 
                src="/about_pic.jpg" 
                alt="picture of Mitchell" 
                width={250} 
                height={250} 
                className="rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-4">Who I Am</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Hey there! I'm Mitchell, a passionate software engineer with a desire to always explore a
                wide variety of technology stacks. With experience in cross-platform and native mobile development,
                enterprise-level event driven microservice integration, and full stack SaaS application
                development, I've found unique problem spaces through each that I've really enjoyed getting
                to explore.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                My approach to development centers on writing clean, maintainable code while never 
                losing sight of the end user's experience. I'm constantly learning and exploring 
                new technologies so I can leverage the best toolsets for each new project I find
                myself diving into.
              </p>
              <a
                  href="/mitchell-rust-resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn inline-flex items-center justify-center px-6 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                  </svg>
                  View Resume
                </a>
            </div>
          </div>
        </div>

        <div className="glass rounded-lg p-8 mb-8">
          <h2 className="text-3xl font-bold mb-4">What I Do</h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-2 h-2 mt-2 bg-[var(--accent)] rounded-full mr-4"></div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Full-Stack Development</h3>
                <p className="text-gray-400">
                  Building end-to-end web applications with modern frameworks like Next.js, React, 
                  and Node.js. From database design to responsive frontends, I handle the complete stack,
                  from payment integration to UX that keeps users engaged.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-2 h-2 mt-2 bg-[var(--accent)] rounded-full mr-4"></div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Enterprise-Grade Event Driven Architecture</h3>
                <p className="text-gray-400">
                  With a focus on event-driven, asynchronous designs, I've built solutions that provide
                  resiliency when the unexpected occurs. Emphasizing RESTful design in these systems, dealing
                  with network and application downtime no longer becomes a weekend support nightmare.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-2 h-2 mt-2 bg-[var(--accent)] rounded-full mr-4"></div>
              <div>
                <h3 className="text-xl font-semibold mb-2">UI/UX Implementation</h3>
                <p className="text-gray-400">
                  For frontend experiences, I have a "product sense" focus on clean and modern design.
                  With each application having its own nuance, I work to find the line between form and
                  function, whether I'm building a modern customer portal, internal developer tooling, or
                  complex dashboards.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-2 h-2 mt-2 bg-[var(--accent)] rounded-full mr-4"></div>
              <div>
                <h3 className="text-xl font-semibold mb-2">API Design & Integration</h3>
                <p className="text-gray-400">
                  Designing and building RESTful APIs that are scalable, secure, and well-documented. 
                  I also have experience integrating with third-party services and platforms.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-2 h-2 mt-2 bg-[var(--accent)] rounded-full mr-4"></div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Continuous Learning and Exploration</h3>
                <p className="text-gray-400">
                  An engineer's education is never complete, and I'm no exception. With a fast-evolving
                  technical landscape, I find plenty of opportunity through personal projects of all
                  types to continue to sharpen my technical edge.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-lg p-8 mb-8">
          <h2 className="text-3xl font-bold mb-4">Technologies I Work With</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              'C#', '.NET', 'TypeScript', 'React', 'Next.js', 'Node.js',
              'PostgreSQL', 'AI Tools', 'Docker', 'Azure', 'Git', 'Terraform'
            ].map((tech) => (
              <div
                key={tech}
                className="px-4 py-3 bg-[var(--card-bg)] border border-[var(--border)] rounded-lg text-center font-medium hover:border-[var(--accent)] transition-colors"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Let's Connect</h2>
          <p className="text-gray-300 text-lg mb-6">
            I'm always interested in discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="mailto:mitchellrust@gmail.com"
              className="btn inline-flex items-center px-8 py-4 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-lg font-semibold text-lg transition-all shadow-lg hover:shadow-xl"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
              Email Me
            </a>
            <a
              href="https://github.com/mitchellrust"
              target="_blank"
              rel="noopener noreferrer"
              className="btn inline-flex items-center px-8 py-4 glass hover:bg-white/10 rounded-lg font-semibold text-lg transition-all"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/mitchellrust"
              target="_blank"
              rel="noopener noreferrer"
              className="btn inline-flex items-center px-8 py-4 glass hover:bg-white/10 rounded-lg font-semibold text-lg transition-all"
            >
              <svg
              className="w-5 h-5 mr-2"
              fill="currentColor"
              viewBox="0 0 24 24"
              >
              <path fillRule="evenodd" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
