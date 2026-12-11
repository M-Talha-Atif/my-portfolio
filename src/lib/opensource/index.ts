import { OpenSourceContribution } from './types'

// All merged open source contributions. `featured: true` entries are the
// ones surfaced in the homepage "Top 5", the rest only appear on the full
// /open-source listing page.
export const openSourceContributions: OpenSourceContribution[] = [
  {
    slug: 'opensre-3702',
    repo: 'OpenSRE (Tracer Cloud)',
    repoUrl: 'https://github.com/Tracer-Cloud/opensre',
    prNumber: '#3702',
    prUrl: 'https://github.com/Tracer-Cloud/opensre/pull/3702',
    title: 'Centralize scattered exception handling into a named hierarchy',
    summary:
      'Refactored scattered exception handling into a centralized, named exception hierarchy with a single safe_execute() boundary.',
    impact:
      "Gave every failure a name and one place it passes through, instead of error handling scattered across the code.",
    technologies: ['Python', 'Error Handling', 'Refactor'],
    category: 'Refactor',
    linesAdded: 64,
    linesRemoved: 16,
    merged: true,
    featured: true,
  },
  {
    slug: 'opensre-3620',
    repo: 'OpenSRE (Tracer Cloud)',
    repoUrl: 'https://github.com/Tracer-Cloud/opensre',
    prNumber: '#3620',
    prUrl: 'https://github.com/Tracer-Cloud/opensre/pull/3620',
    title: 'Fix stale documentation paths after module reorganization',
    summary: 'Fixed stale documentation paths after an internal module reorganization.',
    impact:
      "Fixed old file paths in the docs. Changed only what the issue asked for.",
    technologies: ['Python', 'Documentation'],
    category: 'Documentation',
    linesAdded: 4,
    linesRemoved: 4,
    merged: true,
    featured: false,
  },
  {
    slug: 'opensre-3618',
    repo: 'OpenSRE (Tracer Cloud)',
    repoUrl: 'https://github.com/Tracer-Cloud/opensre',
    prNumber: '#3618',
    prUrl: 'https://github.com/Tracer-Cloud/opensre/pull/3618',
    title: 'Remove legacy constant while preserving migration support',
    summary: 'Removed a legacy constant no longer in use.',
    impact:
      "Removed an unused setting while keeping old installations able to upgrade and uninstall cleanly.",
    technologies: ['Python', 'Backward Compatibility'],
    category: 'Cleanup',
    linesAdded: 8,
    linesRemoved: 5,
    merged: true,
    featured: false,
  },
  {
    slug: 'opensre-4431',
    repo: 'OpenSRE (Tracer Cloud)',
    repoUrl: 'https://github.com/Tracer-Cloud/opensre',
    prNumber: '#4431',
    prUrl: 'https://github.com/Tracer-Cloud/opensre/pull/4431',
    title: 'Explain behaviour in comments instead of citing ticket numbers',
    summary: 'Rewrote two comments that only pointed at old tickets.',
    impact:
      "Two comments now explain why the code does something, instead of pointing at old ticket numbers.",
    technologies: ['Python', 'Documentation', 'Code Quality'],
    category: 'Code Quality',
    linesAdded: 4,
    linesRemoved: 2,
    merged: true,
    featured: false,
  },
  {
    slug: 'opensre-4434',
    repo: 'OpenSRE (Tracer Cloud)',
    repoUrl: 'https://github.com/Tracer-Cloud/opensre',
    prNumber: '#4434',
    prUrl: 'https://github.com/Tracer-Cloud/opensre/pull/4434',
    title: 'Remove unused Telegram gateway startup helper',
    summary:
      'Removed a dead Telegram gateway startup helper function that had no remaining call sites.',
    impact:
      "Checked the git history to be sure the function was really unused. Connecting it again would have run two copies of the same Telegram bot.",
    technologies: ['Python', 'Telegram', 'Distributed Systems'],
    category: 'Dead Code Removal',
    linesAdded: 1,
    linesRemoved: 69,
    merged: true,
    featured: true,
  },
  {
    slug: 'opensre-4444',
    repo: 'OpenSRE (Tracer Cloud)',
    repoUrl: 'https://github.com/Tracer-Cloud/opensre',
    prNumber: '#4444',
    prUrl: 'https://github.com/Tracer-Cloud/opensre/pull/4444',
    title: 'State the cache-stats contract in docstrings',
    summary:
      'Rewrote vague docstrings on a cache-stats value type so they state the real contract instead of a generic description.',
    impact:
      "Read all three places that use it first, then wrote down the rule they already followed.",
    technologies: ['Python', 'Documentation', 'API Design'],
    category: 'Documentation',
    linesAdded: 24,
    linesRemoved: 3,
    merged: true,
    featured: true,
  },
  {
    slug: 'opensre-4458',
    repo: 'OpenSRE (Tracer Cloud)',
    repoUrl: 'https://github.com/Tracer-Cloud/opensre',
    prNumber: '#4458',
    prUrl: 'https://github.com/Tracer-Cloud/opensre/pull/4458',
    title: 'Remove comments that only restate the next line (Azure SQL)',
    summary: 'Cleaned up banner comments in the Azure SQL integration that added no information.',
    impact:
      "Removed comments that repeated the code, and kept the ones that explain real limits.",
    technologies: ['Python', 'Azure SQL', 'Code Quality'],
    category: 'Code Quality',
    linesAdded: 0,
    linesRemoved: 7,
    merged: true,
    featured: false,
  },
  {
    slug: 'opensre-4459',
    repo: 'OpenSRE (Tracer Cloud)',
    repoUrl: 'https://github.com/Tracer-Cloud/opensre',
    prNumber: '#4459',
    prUrl: 'https://github.com/Tracer-Cloud/opensre/pull/4459',
    title: 'Remove comments that only restate the next line (messaging security)',
    summary: 'Cleaned up banner comments in a messaging security module.',
    impact:
      "Removed comments that repeated the code, and kept every one that explains a security rule.",
    technologies: ['Python', 'Security', 'Code Quality'],
    category: 'Code Quality',
    linesAdded: 0,
    linesRemoved: 8,
    merged: true,
    featured: true,
  },
  {
    slug: 'opensre-4460',
    repo: 'OpenSRE (Tracer Cloud)',
    repoUrl: 'https://github.com/Tracer-Cloud/opensre',
    prNumber: '#4460',
    prUrl: 'https://github.com/Tracer-Cloud/opensre/pull/4460',
    title: 'Spell out RabbitMQ timeout constant unit',
    summary: 'Renamed a timeout constant to spell out its unit, matching the rest of the module.',
    impact:
      "Renamed a timeout so its unit is clear, after checking the one place that uses it.",
    technologies: ['Python', 'RabbitMQ', 'Naming Conventions'],
    category: 'Code Quality',
    linesAdded: 2,
    linesRemoved: 2,
    merged: true,
    featured: false,
  },
  {
    slug: 'opensre-4461',
    repo: 'OpenSRE (Tracer Cloud)',
    repoUrl: 'https://github.com/Tracer-Cloud/opensre',
    prNumber: '#4461',
    prUrl: 'https://github.com/Tracer-Cloud/opensre/pull/4461',
    title: 'Spell out session event poll constant unit',
    summary: 'Renamed a CLI poll timeout constant to spell out its unit.',
    impact:
      "Renamed a timer so its unit is clear, and left a similar name elsewhere alone because it was unrelated.",
    technologies: ['Python', 'CLI', 'Naming Conventions'],
    category: 'Code Quality',
    linesAdded: 2,
    linesRemoved: 2,
    merged: true,
    featured: false,
  },
  {
    slug: 'checkstyle-18807',
    repo: 'Apache Checkstyle',
    repoUrl: 'https://github.com/checkstyle/checkstyle',
    prNumber: '#18807',
    prUrl: 'https://github.com/checkstyle/checkstyle/pull/18807',
    title: 'Documentation contribution',
    summary:
      'Documentation contribution to a Java static analysis tool used by thousands of production projects.',
    impact:
      "Updated documentation in a widely used Java tool, following the project’s own review rules.",
    technologies: ['Java', 'Documentation', 'Open Source Governance'],
    category: 'Documentation',
    linesAdded: 32,
    linesRemoved: 1,
    merged: true,
    featured: true,
  },
]

export function getFeaturedContributions(): OpenSourceContribution[] {
  return openSourceContributions.filter((c) => c.featured)
}

export function getAllTechnologies(): string[] {
  const set = new Set<string>()
  openSourceContributions.forEach((c) => c.technologies.forEach((t) => set.add(t)))
  return Array.from(set).sort()
}

export function getAllCategories(): string[] {
  const set = new Set<string>()
  openSourceContributions.forEach((c) => set.add(c.category))
  return Array.from(set).sort()
}
