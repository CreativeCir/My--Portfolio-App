import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <main className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center text-center animate-fade-in">
          <div className="relative mb-8">
            <Image
              src="/assets/profile_picture.jpeg"
              alt="Profile Picture"
              width={200}
              height={200}
              className="rounded-full shadow-2xl border-4 border-white dark:border-gray-700 hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 opacity-20 animate-pulse"></div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">
            Welcome to My Portfolio
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-2xl">
            Hi, I&apos;m a passionate web developer creating amazing digital experiences with modern technologies.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
            <a
              href="/about"
              className="group p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200 dark:border-gray-700"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">👨‍💻</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                About Me
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Learn more about my skills, experience, and what drives my passion for web development.
              </p>
            </a>

            <a
              href="/projects"
              className="group p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200 dark:border-gray-700"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🚀</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Projects
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Discover the innovative projects I&apos;ve built and the technologies I&apos;ve mastered.
              </p>
            </a>

            <a
              href="/contact"
              className="group p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-200 dark:border-gray-700"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">📧</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Contact
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Get in touch with me for collaborations, opportunities, or just to say hello.
              </p>
            </a>
          </div>

          <div className="mt-16 flex flex-col sm:flex-row gap-4">
            <a
              href="/projects"
              className="btn-primary px-8 py-3 text-lg font-semibold rounded-full hover:scale-105 transition-transform duration-200"
            >
              View My Work
            </a>
            <a
              href="/contact"
              className="btn-secondary px-8 py-3 text-lg font-semibold rounded-full hover:scale-105 transition-transform duration-200"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}