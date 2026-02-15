import { getRepo, getReadme } from '@/lib/api';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ClearLoaderOnMount from '@/components/ClearLoaderOnMount';

interface ProjectPageProps {
  params: Promise<{
    owner: string;
    repo: string;
  }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { owner, repo } = await params;
  
  let repoData;
  let readmeData;

  try {
    repoData = await getRepo(repo);
  } catch (error) {
    console.error('Failed to fetch repo:', error);
    notFound();
  }

  try {
    readmeData = await getReadme(repo);
  } catch (error) {
    console.error('Failed to fetch README:', error);
    readmeData = null;
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <ClearLoaderOnMount />
      <div className="max-w-5xl mx-auto">
        <Link
          href="/projects"
          className="inline-flex items-center text-[var(--accent)] hover:text-[var(--accent-hover)] mb-8 transition-colors"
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
            <path d="M15 19l-7-7 7-7"></path>
          </svg>
          Back to Projects
        </Link>

        <div className="glass rounded-lg p-8 mb-8">
          <h1 className="text-4xl font-bold mb-4">{repoData.name}</h1>
          
          {repoData.description && (
            <p className="text-xl text-gray-300 mb-6">{repoData.description}</p>
          )}

          <div className="flex flex-wrap gap-3 mb-6">
            {repoData.language && (
              <span className="px-4 py-2 glass rounded-full text-sm font-medium">
                {repoData.language}
              </span>
            )}
            {repoData.topics.map((topic) => (
              <span
                key={topic}
                className="px-4 py-2 glass bg-[var(--accent)]/20 text-[var(--accent)] rounded-full text-sm font-medium"
              >
                {topic}
              </span>
            ))}
            {/* Checking for > 1 stargazers because I star repos to get them to show up on the site */}
            {repoData.stargazers_count > 1 && (
              <span className="px-4 py-2 glass rounded-full text-sm font-medium flex items-center">
                <svg
                  className="w-4 h-4 mr-1.5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {repoData.stargazers_count} stars
              </span>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={repoData.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn flex items-center justify-center px-6 py-3 glass hover:bg-white/10 rounded-lg font-semibold transition-all"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              View on GitHub
            </a>

            {repoData.homepage && (
              <a
                href={repoData.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="btn flex items-center justify-center px-6 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl"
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
                  <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                </svg>
                See it Live
              </a>
            )}
          </div>
        </div>

        {readmeData ? (
          <div className="glass rounded-lg p-8">
            <MarkdownRenderer markdown={readmeData.markdown} />
          </div>
        ) : (
          <div className="glass rounded-lg p-8 text-center">
            <p className="text-gray-400">No README available for this project</p>
          </div>
        )}
      </div>
    </div>
  );
}
