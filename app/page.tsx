import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Page() {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Hero Section */}
            <section className="flex-1 flex flex-col items-center justify-center px-4 py-16 md:py-24">
                <div className="max-w-4xl mx-auto text-center space-y-6">
                    <Badge variant="outline" className="mb-4">
                        Next.js 16 • App Router • TypeScript
                    </Badge>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                        Next.js Starter
                    </h1>
                    <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
                        A modern, full-featured Next.js starter template with authentication, 
                        database integration, and a beautiful UI built with shadcn/ui components.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                        <Button asChild size="lg">
                            <Link href="/auth/sign-up">Get Started</Link>
                        </Button>
                        <Button asChild variant="outline" size="lg">
                            <Link href="/auth/sign-in">Sign In</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 md:py-24 px-4 bg-muted/30">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Everything You Need to Build Fast
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            This starter includes all the essential features and tools to help you 
                            build production-ready applications quickly.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Authentication Feature */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    🔐 Authentication
                                </CardTitle>
                                <CardDescription>
                                    Secure user authentication out of the box
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>• Email/Password authentication</li>
                                    <li>• Google OAuth integration</li>
                                    <li>• Session management</li>
                                    <li>• Protected routes</li>
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Database Feature */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    🗄️ Database
                                </CardTitle>
                                <CardDescription>
                                    Type-safe database with Drizzle ORM
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>• PostgreSQL with Drizzle ORM</li>
                                    <li>• Local development with Docker</li>
                                    <li>• Production-ready with Neon</li>
                                    <li>• Type-safe queries</li>
                                </ul>
                            </CardContent>
                        </Card>

                        {/* UI Components Feature */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    🎨 UI Components
                                </CardTitle>
                                <CardDescription>
                                    Beautiful components from shadcn/ui
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>• Comprehensive component library</li>
                                    <li>• Radix UI primitives</li>
                                    <li>• Tailwind CSS styling</li>
                                    <li>• Dark mode support</li>
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Modern Stack Feature */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    ⚡ Modern Stack
                                </CardTitle>
                                <CardDescription>
                                    Built with the latest technologies
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>• Next.js 16 App Router</li>
                                    <li>• React Server Components</li>
                                    <li>• TypeScript for type safety</li>
                                    <li>• ESLint for code quality</li>
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Developer Experience Feature */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    🛠️ Developer Experience
                                </CardTitle>
                                <CardDescription>
                                    Optimized for productivity
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>• Responsive sidebar navigation</li>
                                    <li>• Theme provider with system detection</li>
                                    <li>• Hot reload development</li>
                                    <li>• Comprehensive documentation</li>
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Production Ready Feature */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    🚀 Production Ready
                                </CardTitle>
                                <CardDescription>
                                    Deploy anywhere with confidence
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2 text-sm text-muted-foreground">
                                    <li>• Optimized builds</li>
                                    <li>• Environment configuration</li>
                                    <li>• Database migrations</li>
                                    <li>• Vercel-ready deployment</li>
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 md:py-24 px-4">
                <div className="max-w-4xl mx-auto text-center space-y-6">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Ready to Start Building?
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Get started in minutes with our comprehensive starter template. 
                        Everything you need is already configured and ready to go.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                        <Button asChild size="lg">
                            <Link href="/auth/sign-up">Create Account</Link>
                        </Button>
                        <Button asChild variant="outline" size="lg">
                            <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
                                View on GitHub
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
