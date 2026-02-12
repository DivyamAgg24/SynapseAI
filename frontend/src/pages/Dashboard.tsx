import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [isGithubConnected, setIsGithubConnected] = useState(false);
    const [isJiraConnected, setIsJiraConnected] = useState(false);
    const [isConnecting, setIsConnecting] = useState({ github: false, jira: false });

    // Backend API URL
    const API_URL = 'http://localhost:8000';

    // Projects data
    const [githubProjects, setGithubProjects] = useState([]);
    const [jiraProjects, setJiraProjects] = useState([]);
    const [stats, setStats] = useState([]);
    const [selectedJiraProject, setSelectedJiraProject] = useState<any>(null);
    const [jiraIssues, setJiraIssues] = useState([]);
    const [showNewIssueModal, setShowNewIssueModal] = useState(false);
    const [newIssue, setNewIssue] = useState({ summary: '', description: '' });
    const [isCreatingIssue, setIsCreatingIssue] = useState(false);
    const [duplicateResults, setDuplicateResults] = useState<any>(null);

    // Handle GitHub connection
    const handleGithubConnect = async () => {
        setIsConnecting({ ...isConnecting, github: true });
        window.location.href = `${API_URL}/auth/github`;
    };

    // Handle Jira connection
    const handleJiraConnect = async () => {
        setIsConnecting({ ...isConnecting, jira: true });
        window.location.href = `${API_URL}/auth/jira`;
    };

    // Load GitHub user and repos
    useEffect(() => {
        const loadGithubUser = async () => {
            try {
                const res = await axios.get(`${API_URL}/github/me`, { withCredentials: true });

                if (res.data.logged_in) {
                    localStorage.setItem("github_username", res.data.username);
                    setIsGithubConnected(true);
                    console.log(JSON.stringify(res.data))
                    // Fetch repos
                    const repos = await axios.get(`${API_URL}/github/repos?user_id=${res.data.username}`);
                    setGithubProjects(repos.data);
                }
            } catch (err) {
                console.log("User not logged in");
                setIsGithubConnected(false)
                localStorage.removeItem("github_username");
            }
        }

        loadGithubUser();
    }, []);

    // Load Jira user and projects
    useEffect(() => {
        const loadJiraUser = async () => {
            try {
                const res = await axios.get(`${API_URL}/jira/me`, { withCredentials: true });
                console.log("jira/me: ", JSON.stringify(res.data))

                if (res.data.logged_in) {
                    localStorage.setItem("jira_username", res.data.username);
                    localStorage.setItem("jira_email", res.data.email);
                    setIsJiraConnected(true);
                    // Fetch jira projects
                    const projects = await axios.get(`${API_URL}/jira/projects?user_id=${res.data.username}`);
                    setJiraProjects(projects.data);
                }
            } catch (err) {
                console.log("User not logged in");
                setIsJiraConnected(false)
                localStorage.removeItem("jira_username");
                localStorage.removeItem("jira_email");
            }
        }

        loadJiraUser();
    }, []);

    // Fetch Jira issues when a project is selected
    const fetchJiraIssues = async (projectKey: string) => {
        try {
            const userId = localStorage.getItem("jira_username")
            const response = await axios.get(`${API_URL}/jira/issues/${projectKey}?user_id=${userId}`, { withCredentials: true });
            setJiraIssues(response.data.issues || []);
        } catch (error) {
            console.error('Error fetching Jira issues:', error);
        }
    };

    // Check for duplicates
    const checkForDuplicates = async (projectName: string, text: string) => {
        try {
            const response = await axios.post(`${API_URL}/duplicate`, {
                project_name: projectName,
                text: text
            });
            return response.data;
        } catch (error) {
            console.error('Error checking duplicates:', error);
            return null;
        }
    };

    // Create new issue
    const handleCreateIssue = async () => {
        if (!selectedJiraProject || !newIssue.summary) return;

        setIsCreatingIssue(true);

        // Check for duplicates first
        const duplicateCheck = await checkForDuplicates(
            selectedJiraProject.key,
            `${newIssue.summary} ${newIssue.description}`
        );

        if (duplicateCheck && duplicateCheck.results && duplicateCheck.results.length > 0) {
            setDuplicateResults(duplicateCheck.results);
            setIsCreatingIssue(false);
            return; // Show duplicate warning
        }
        setIsCreatingIssue(false);
        return

        // If no duplicates, proceed to create issue
        // try {
        //     await axios.post(`${API_URL}/jira/create-issue`, {
        //         project_key: selectedJiraProject.key,
        //         summary: newIssue.summary,
        //         description: newIssue.description
        //     }, { withCredentials: true });

        //     // Refresh issues
        //     await fetchJiraIssues(selectedJiraProject.key);

        //     // Reset form
        //     setNewIssue({ summary: '', description: '' });
        //     setShowNewIssueModal(false);
        //     setDuplicateResults(null);
        // } catch (error) {
        //     console.error('Error creating issue:', error);
        // } finally {
        //     setIsCreatingIssue(false);
        // }
    };

    // Force create issue even with duplicates
    const forceCreateIssue = async () => {
        if (!selectedJiraProject || !newIssue.summary) return;

        setIsCreatingIssue(true);

        try {
            await axios.post(`${API_URL}/jira/create-issue`, {
                project_key: selectedJiraProject.key,
                summary: newIssue.summary,
                description: newIssue.description
            }, { withCredentials: true });

            // Refresh issues
            await fetchJiraIssues(selectedJiraProject.key);

            // Reset form
            setNewIssue({ summary: '', description: '' });
            setShowNewIssueModal(false);
            setDuplicateResults(null);
        } catch (error) {
            console.error('Error creating issue:', error);
        } finally {
            setIsCreatingIssue(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 font-['Outfit']">
            {/* Animated background */}
            <div className="fixed inset-0 opacity-30">
                <div className="absolute top-0 right-0 w-125 h-125 bg-purple-200 rounded-full blur-[120px]" />
                <div className="absolute bottom-0 left-0 w-150 h-150 bg-blue-200 rounded-full blur-[120px]" />
            </div>

            {/* Main container */}
            <div className="relative z-10 flex h-screen overflow-hidden">
                {/* Sidebar */}
                <AnimatePresence>
                    {sidebarOpen && (
                        <motion.aside
                            initial={{ x: -300, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -300, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.6, 0.05, 0.01, 0.9] }}
                            className="w-72 bg-white border-r border-gray-200 flex flex-col shadow-lg"
                        >
                            {/* Logo */}
                            <div className="p-6 border-b border-gray-200">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-linear-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
                                        <span className="text-xl font-bold text-white">S</span>
                                    </div>
                                    <span className="text-xl font-bold bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                                        SynapseAI
                                    </span>
                                </div>
                            </div>

                            {/* Navigation */}
                            <nav className="flex-1 p-4 space-y-2">
                                {[
                                    { id: 'overview', label: 'Overview', icon: '📊' },
                                    { id: 'github_projects', label: 'Github Repos', icon: '📦' },
                                    { id: 'jira_projects', label: 'Jira Projects', icon: '📁' },
                                ].map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => {
                                            setActiveTab(item.id);
                                            setSelectedJiraProject(null);
                                            setJiraIssues([]);
                                        }}
                                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${activeTab === item.id
                                            ? 'bg-linear-to-r from-purple-100 to-blue-100 border border-purple-300 text-purple-900'
                                            : 'hover:bg-gray-100 text-gray-700'
                                            }`}
                                    >
                                        <span className="text-2xl">{item.icon}</span>
                                        <span className="font-medium">{item.label}</span>
                                    </button>
                                ))}
                            </nav>

                            {/* Connected accounts */}
                            <div className="p-4 border-t border-gray-200 space-y-2">
                                <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Connected Accounts</p>
                                <div className="space-y-2">
                                    <button
                                        onClick={handleGithubConnect}
                                        disabled={isGithubConnected || isConnecting.github}
                                        className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <div className="flex items-center space-x-2">
                                            <div className="w-8 h-8 bg-purple-100 rounded flex items-center justify-center text-sm text-purple-700 font-semibold">GH</div>
                                            <span className="text-sm font-medium text-gray-700">
                                                {isGithubConnected ? 'GitHub' : 'Connect GitHub'}
                                            </span>
                                        </div>
                                        {isConnecting.github ? (
                                            <div className="w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
                                        ) : isGithubConnected ? (
                                            <div className="w-2 h-2 bg-green-500 rounded-full" />
                                        ) : (
                                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        )}
                                    </button>
                                    <button
                                        onClick={handleJiraConnect}
                                        disabled={isJiraConnected || isConnecting.jira}
                                        className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <div className="flex items-center space-x-2">
                                            <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center text-sm text-blue-700 font-semibold">JR</div>
                                            <span className="text-sm font-medium text-gray-700">
                                                {isJiraConnected ? 'Jira' : 'Connect Jira'}
                                            </span>
                                        </div>
                                        {isConnecting.jira ? (
                                            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                                        ) : isJiraConnected ? (
                                            <div className="w-2 h-2 bg-green-500 rounded-full" />
                                        ) : (
                                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </motion.aside>
                    )}
                </AnimatePresence>

                {/* Main content */}
                <main className="flex-1 overflow-y-auto">
                    {/* Header */}
                    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-gray-200">
                        <div className="flex items-center justify-between px-8 py-4">
                            <div className="flex items-center space-x-4">
                                <button
                                    onClick={() => setSidebarOpen(!sidebarOpen)}
                                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-700"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                </button>
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                                    <p className="text-sm text-gray-500">
                                        {selectedJiraProject
                                            ? `${selectedJiraProject.name} - Issues`
                                            : "Welcome back! Here's your project overview"}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-4">
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Search tickets..."
                                        className="w-64 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100 transition-all text-gray-900"
                                    />
                                    <svg className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative text-gray-700">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                    </svg>
                                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                                </button>
                                <div className="w-10 h-10 bg-linear-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center font-bold text-white">
                                    U
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* Main content */}
                    <div className="px-8 py-8">
                        {/* Show empty state if not connected */}
                        {!isGithubConnected && !isJiraConnected ? (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex flex-col items-center justify-center min-h-[60vh] text-center"
                            >
                                <div className="w-32 h-32 bg-linear-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mb-6">
                                    <svg className="w-16 h-16 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                    </svg>
                                </div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-3">Connect Your Accounts</h2>
                                <p className="text-lg text-gray-500 mb-8 max-w-md">
                                    Connect your GitHub and Jira accounts to start detecting duplicate tickets and getting AI-powered fix suggestions.
                                </p>
                                <div className="flex gap-4">
                                    {!isGithubConnected && (
                                        <button
                                            onClick={handleGithubConnect}
                                            disabled={isConnecting.github}
                                            className="px-6 py-3 bg-linear-to-r from-purple-600 to-purple-700 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all flex items-center space-x-2 disabled:opacity-50"
                                        >
                                            {isConnecting.github ? (
                                                <>
                                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                                    <span>Connecting...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                                    </svg>
                                                    <span>Connect GitHub</span>
                                                </>
                                            )}
                                        </button>
                                    )}
                                    {!isJiraConnected && (
                                        <button
                                            onClick={handleJiraConnect}
                                            disabled={isConnecting.jira}
                                            className="px-6 py-3 bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center space-x-2 disabled:opacity-50"
                                        >
                                            {isConnecting.jira ? (
                                                <>
                                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                                    <span>Connecting...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005zm5.723-5.756H5.736a5.215 5.215 0 0 0 5.215 5.214h2.129v2.058a5.218 5.218 0 0 0 5.215 5.214V6.758a1.001 1.001 0 0 0-1.001-1.001zM23.013 0H11.455a5.215 5.215 0 0 0 5.215 5.215h2.129v2.057A5.215 5.215 0 0 0 24 12.483V1.005A1.001 1.001 0 0 0 23.013 0Z" />
                                                    </svg>
                                                    <span>Connect Jira</span>
                                                </>
                                            )}
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        ) : (
                            <>
                                {/* GitHub Projects Tab */}
                                {activeTab === "github_projects" && githubProjects.length > 0 && (
                                    <div className="space-y-6">
                                        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                                            <h2 className="text-xl font-bold text-gray-900 mb-6">Your GitHub Repositories</h2>
                                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                                {githubProjects.map((project: any, index: number) => (
                                                    <motion.div
                                                        key={project.id}
                                                        initial={{ opacity: 0, y: 20 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ delay: index * 0.05, duration: 0.3 }}
                                                        className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-purple-300 hover:shadow-md transition-all cursor-pointer group"
                                                    >
                                                        <div className="flex items-start space-x-3">
                                                            <div className="w-10 h-10 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                                                                <span className="text-sm font-bold">GH</span>
                                                            </div>
                                                            <div className="flex-1 min-w-0">
                                                                <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors truncate">
                                                                    {project.name}
                                                                </h3>
                                                                {project.description && (
                                                                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                                                                        {project.description}
                                                                    </p>
                                                                )}
                                                                <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                                                                    {project.language && (
                                                                        <span className="flex items-center gap-1">
                                                                            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                                                                            {project.language}
                                                                        </span>
                                                                    )}
                                                                    {project.stargazers_count !== undefined && (
                                                                        <span>⭐ {project.stargazers_count}</span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Jira Projects Tab */}
                                {activeTab === "jira_projects" && (
                                    <div className="space-y-6">
                                        {!selectedJiraProject ? (
                                            // Show Jira projects list
                                            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                                                <h2 className="text-xl font-bold text-gray-900 mb-6">Your Jira Projects</h2>
                                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                                    {jiraProjects.map((project: any, index: number) => (
                                                        <motion.div
                                                            key={project.id}
                                                            initial={{ opacity: 0, y: 20 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            transition={{ delay: index * 0.05, duration: 0.3 }}
                                                            onClick={() => {
                                                                setSelectedJiraProject(project);
                                                                fetchJiraIssues(project.key);
                                                            }}
                                                            className="p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer group"
                                                        >
                                                            <div className="flex items-start space-x-3">
                                                                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                                                                    <span className="text-sm font-bold">{project.key}</span>
                                                                </div>
                                                                <div className="flex-1 min-w-0">
                                                                    <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors truncate">
                                                                        {project.name}
                                                                    </h3>
                                                                    <p className="text-xs text-gray-500 mt-1">
                                                                        {project.projectTypeKey || 'Project'}
                                                                    </p>
                                                                    <div className="flex items-center gap-2 mt-2">
                                                                        <svg className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                                        </svg>
                                                                        <span className="text-xs text-gray-500 group-hover:text-blue-600 transition-colors">
                                                                            View Issues
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        ) : (
                                            // Show issues for selected project
                                            <div className="space-y-4">
                                                {/* Back button and header */}
                                                <div className="flex items-center justify-between">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedJiraProject(null);
                                                            setJiraIssues([]);
                                                        }}
                                                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                                        </svg>
                                                        <span className="font-medium">Back to Projects</span>
                                                    </button>
                                                    <button
                                                        onClick={() => setShowNewIssueModal(true)}
                                                        className="px-4 py-2 bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center gap-2"
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                                        </svg>
                                                        New Issue
                                                    </button>
                                                </div>

                                                {/* Issues list */}
                                                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                                                    <h2 className="text-xl font-bold text-gray-900 mb-6">
                                                        Issues in {selectedJiraProject.name}
                                                    </h2>
                                                    {jiraIssues.length === 0 ? (
                                                        <div className="text-center py-12">
                                                            <p className="text-gray-500">No issues found in this project</p>
                                                        </div>
                                                    ) : (
                                                        <div className="space-y-3">
                                                            {jiraIssues.map((issue: any, index: number) => (
                                                                <motion.div
                                                                    key={issue.id}
                                                                    initial={{ opacity: 0, x: -20 }}
                                                                    animate={{ opacity: 1, x: 0 }}
                                                                    transition={{ delay: index * 0.05, duration: 0.3 }}
                                                                    className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all"
                                                                >
                                                                    <div className="flex items-start justify-between">
                                                                        <div className="flex-1">
                                                                            <div className="flex items-center gap-2 mb-2">
                                                                                <span className="text-xs font-mono text-gray-500">{issue.key}</span>
                                                                                <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${issue.fields.status.name === 'Done' ? 'bg-green-100 text-green-700' :
                                                                                    issue.fields.status.name === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                                                                                        'bg-gray-100 text-gray-700'
                                                                                    }`}>
                                                                                    {issue.fields.status.name}
                                                                                </span>
                                                                            </div>
                                                                            <h3 className="font-semibold text-gray-900 mb-1">
                                                                                {issue.fields.summary}
                                                                            </h3>
                                                                            {issue.fields.description && issue.fields.description.content && (
                                                                                <p className="text-sm flex text-gray-600 leading-relaxed">
                                                                                    <div>Description: {issue.fields.description.content
                                                                                        .map((block: any) => block.content?.map((t: any) => t.text).join(" "))
                                                                                        .join("\n")}</div>
                                                                                </p>
                                                                            )}
                                                                            {issue.fields.assignee && (
                                                                                <p className="text-sm text-gray-500">
                                                                                    Assigned to: {issue.fields.assignee.displayName}
                                                                                </p>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                </motion.div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Overview Tab */}
                                {activeTab === "overview" && (
                                    <div className="text-center py-12">
                                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to SynapseAI</h2>
                                        <p className="text-gray-500 mb-6">
                                            Navigate to GitHub Repos or Jira Projects to get started
                                        </p>
                                        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                                            {isGithubConnected && (
                                                <button
                                                    onClick={() => setActiveTab('github_projects')}
                                                    className="p-6 bg-linear-to-br from-purple-50 to-purple-100 rounded-2xl border border-purple-200 hover:shadow-lg transition-all"
                                                >
                                                    <div className="text-4xl mb-3">📦</div>
                                                    <h3 className="font-bold text-gray-900 mb-2">GitHub Repos</h3>
                                                    <p className="text-sm text-gray-600">{githubProjects.length} repositories</p>
                                                </button>
                                            )}
                                            {isJiraConnected && (
                                                <button
                                                    onClick={() => setActiveTab('jira_projects')}
                                                    className="p-6 bg-linear-to-br from-blue-50 to-blue-100 rounded-2xl border border-blue-200 hover:shadow-lg transition-all"
                                                >
                                                    <div className="text-4xl mb-3">📁</div>
                                                    <h3 className="font-bold text-gray-900 mb-2">Jira Projects</h3>
                                                    <p className="text-sm text-gray-600">{jiraProjects.length} projects</p>
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </main>
            </div>

            {/* New Issue Modal */}
            <AnimatePresence>
                {showNewIssueModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                        onClick={() => {
                            setShowNewIssueModal(false);
                            setDuplicateResults(null);
                        }}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                        >
                            <div className="p-6 border-b border-gray-200">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-bold text-gray-900">Create New Issue</h2>
                                    <button
                                        onClick={() => {
                                            setShowNewIssueModal(false);
                                            setDuplicateResults(null);
                                        }}
                                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                    >
                                        <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <div className="p-6 space-y-4">
                                {duplicateResults && duplicateResults.length > 0 ? (
                                    // Show duplicate warning
                                    <div className="space-y-4">
                                        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                            <div className="flex items-start gap-3">
                                                <svg className="w-6 h-6 text-red-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                                </svg>
                                                <div>
                                                    <h3 className="font-bold text-red-900 mb-1">Potential Duplicates Found</h3>
                                                    <p className="text-sm text-red-700">
                                                        We found {duplicateResults.length} similar issue(s) that might be duplicates:
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            {duplicateResults.map((result: any, index: number) => (
                                                <div key={index} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                                    <div className="flex items-center justify-between">
                                                        <div>
                                                            <p className="font-medium text-gray-900">Issue: {result.ticket_id}</p>
                                                            <p className="text-sm text-gray-600">
                                                                Similarity: {(result.score * 100).toFixed(1)}%
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => {
                                                    setShowNewIssueModal(false);
                                                    setDuplicateResults(null);
                                                    setNewIssue({ summary: '', description: '' });
                                                }}
                                                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                onClick={forceCreateIssue}
                                                disabled={isCreatingIssue}
                                                className="flex-1 px-4 py-2 bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                                            >
                                                {isCreatingIssue ? 'Creating...' : 'Create Anyway'}
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    // Show form
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Summary *
                                            </label>
                                            <input
                                                type="text"
                                                value={newIssue.summary}
                                                onChange={(e) => setNewIssue({ ...newIssue, summary: e.target.value })}
                                                placeholder="Brief description of the issue"
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Description
                                            </label>
                                            <textarea
                                                value={newIssue.description}
                                                onChange={(e) => setNewIssue({ ...newIssue, description: e.target.value })}
                                                placeholder="Detailed description of the issue"
                                                rows={6}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                                            />
                                        </div>

                                        <div className="flex gap-3 pt-4">
                                            <button
                                                onClick={() => {
                                                    setShowNewIssueModal(false);
                                                    setNewIssue({ summary: '', description: '' });
                                                }}
                                                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                onClick={handleCreateIssue}
                                                disabled={isCreatingIssue || !newIssue.summary}
                                                className="flex-1 px-4 py-2 bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
                                            >
                                                {isCreatingIssue ? 'Creating...' : 'Create Issue'}
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Dashboard;