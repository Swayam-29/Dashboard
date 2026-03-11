import { Search, Book, MessageCircle, Mail, FileText, ExternalLink, HelpCircle } from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

export function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const resources = [
    {
      title: "API Documentation",
      description: "Complete API reference and integration guides",
      icon: Book,
      color: "bg-blue-50",
      iconColor: "text-blue-600",
      link: "#",
    },
    {
      title: "Community Forum",
      description: "Connect with other developers and get help",
      icon: MessageCircle,
      color: "bg-purple-50",
      iconColor: "text-purple-600",
      link: "#",
    },
    {
      title: "Contact Support",
      description: "Get in touch with our support team",
      icon: Mail,
      color: "bg-green-50",
      iconColor: "text-green-600",
      link: "#",
    },
    {
      title: "Changelog",
      description: "Stay updated with latest features and fixes",
      icon: FileText,
      color: "bg-orange-50",
      iconColor: "text-orange-600",
      link: "#",
    },
  ];

  const faqs = [
    {
      category: "Getting Started",
      questions: [
        {
          q: "How do I get started with Sylix?",
          a: "To get started with Sylix, sign up for an account, obtain your API key from the settings page, and make your first API request using our comprehensive documentation.",
        },
        {
          q: "What models are available?",
          a: "Sylix currently offers three models: Sylix 1.0, Sylix 1.1, and Sylix 1.2. Each model is optimized for different use cases. Sylix Pro is coming soon.",
        },
        {
          q: "How do I integrate Sylix into my application?",
          a: "You can integrate Sylix using our REST API, SDKs for popular languages, or through our integrations with platforms like Zapier and webhooks.",
        },
      ],
    },
    {
      category: "Billing & Pricing",
      questions: [
        {
          q: "What does the free plan include?",
          a: "The free plan includes unlimited API requests, access to all models, priority support, and advanced analytics for admin accounts.",
        },
        {
          q: "How does billing work?",
          a: "Billing is processed monthly based on your usage. You'll receive an invoice at the beginning of each month for the previous month's usage.",
        },
        {
          q: "Can I upgrade or downgrade my plan?",
          a: "Yes, you can upgrade or downgrade your plan at any time from the Billing page. Changes take effect immediately.",
        },
      ],
    },
    {
      category: "API & Technical",
      questions: [
        {
          q: "What are the rate limits?",
          a: "Rate limits vary by plan. Admin accounts have unlimited API requests. Check your dashboard for your specific rate limits.",
        },
        {
          q: "How do I handle API errors?",
          a: "Our API returns standard HTTP status codes. Check the response body for detailed error messages and refer to our error handling documentation.",
        },
        {
          q: "Is there a sandbox environment?",
          a: "Yes, you can use development API keys for testing without affecting your production quota or data.",
        },
      ],
    },
    {
      category: "Security & Privacy",
      questions: [
        {
          q: "How is my data protected?",
          a: "We use industry-standard encryption for data in transit and at rest. All API requests are made over HTTPS.",
        },
        {
          q: "Do you store my API requests?",
          a: "We temporarily store logs for debugging and analytics purposes. You can configure retention settings in your account preferences.",
        },
        {
          q: "How do I enable two-factor authentication?",
          a: "You can enable 2FA from the Security section in Settings. We support authenticator apps and SMS verification.",
        },
      ],
    },
  ];

  const tutorials = [
    {
      title: "Quick Start Guide",
      description: "Get up and running with Sylix in 5 minutes",
      duration: "5 min read",
    },
    {
      title: "Building Your First Chatbot",
      description: "Step-by-step tutorial for creating a chatbot",
      duration: "15 min read",
    },
    {
      title: "Advanced Integration Patterns",
      description: "Best practices for production deployments",
      duration: "20 min read",
    },
    {
      title: "Optimizing API Performance",
      description: "Tips for faster response times and better efficiency",
      duration: "10 min read",
    },
  ];

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">Help Center</h1>
        <p className="text-gray-600 mt-1">Find answers, guides, and resources</p>
      </div>

      {/* Search */}
      <Card className="p-8 mb-8 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-100">
        <div className="max-w-2xl mx-auto text-center">
          <HelpCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">How can we help you?</h2>
          <p className="text-gray-600 mb-6">Search our knowledge base for answers</p>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search for help..."
              className="pl-12 h-12 bg-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </Card>

      {/* Quick Resources */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((resource) => (
            <Card key={resource.title} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className={`w-12 h-12 ${resource.color} rounded-lg flex items-center justify-center mb-4`}>
                <resource.icon className={`w-6 h-6 ${resource.iconColor}`} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{resource.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{resource.description}</p>
              <Button variant="ghost" size="sm" className="gap-2 p-0 h-auto">
                Learn more
                <ExternalLink className="w-4 h-4" />
              </Button>
            </Card>
          ))}
        </div>
      </div>

      {/* Tutorials */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Popular Tutorials</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tutorials.map((tutorial) => (
            <Card key={tutorial.title} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">{tutorial.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{tutorial.description}</p>
                  <span className="text-xs text-gray-500">{tutorial.duration}</span>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400 ml-4 flex-shrink-0" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((category) => (
            <Card key={category.category} className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">{category.category}</h3>
              <Accordion type="single" collapsible className="space-y-2">
                {category.questions.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Card>
          ))}
        </div>
      </div>

      {/* Contact Support */}
      <Card className="p-8 mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="text-center max-w-2xl mx-auto">
          <MessageCircle className="w-12 h-12 mx-auto mb-4" />
          <h3 className="text-2xl font-semibold mb-2">Still need help?</h3>
          <p className="mb-6 text-blue-100">
            Our support team is here to help you with any questions or issues
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="secondary" className="gap-2">
              <Mail className="w-4 h-4" />
              Email Support
            </Button>
            <Button variant="outline" className="gap-2 bg-white text-blue-600 hover:bg-gray-100">
              <MessageCircle className="w-4 h-4" />
              Live Chat
            </Button>
          </div>
        </div>
      </Card>
    </>
  );
}
