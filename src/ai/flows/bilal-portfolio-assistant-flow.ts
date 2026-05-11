'use server';
/**
 * @fileOverview An AI chatbot flow that provides concise and tailored answers about Bilal Ahmed Ramadan's skills,
 * projects, and experience based on his portfolio content.
 *
 * - bilalPortfolioAssistant - A function that handles queries about Bilal's portfolio.
 * - BilalPortfolioAssistantInput - The input type for the bilalPortfolioAssistant function.
 * - BilalPortfolioAssistantOutput - The return type for the bilalPortfolioAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const BilalPortfolioAssistantInputSchema = z.object({
  query: z.string().describe("The user's question about Bilal Ahmed Ramadan's skills, projects, or experience."),
});
export type BilalPortfolioAssistantInput = z.infer<typeof BilalPortfolioAssistantInputSchema>;

const BilalPortfolioAssistantOutputSchema = z.object({
  response: z.string().describe("A concise and tailored answer to the user's query."),
});
export type BilalPortfolioAssistantOutput = z.infer<typeof BilalPortfolioAssistantOutputSchema>;

export async function bilalPortfolioAssistant(input: BilalPortfolioAssistantInput): Promise<BilalPortfolioAssistantOutput> {
  return bilalPortfolioAssistantFlow(input);
}

const portfolioContent = `
Bilal Ahmed Ramadan - Professional Engineer

Headline: "Designing Smart Engineering Solutions with Precision and Innovation"

Introduction: Bilal Ahmed Ramadan is a dedicated and results-oriented Professional Engineer with a passion for transforming complex challenges into practical, efficient solutions. He excels in technical planning, project coordination, design review, and problem-solving, consistently delivering high-quality engineering solutions that drive project success and innovation.

About Me: Bilal Ahmed Ramadan is a dedicated engineer with extensive experience in technical planning, project coordination, design review, problem-solving, and delivering efficient engineering solutions. He is committed to innovation and precision in every project he undertakes.

Skills:
- Engineering Design
- Project Planning
- Technical Documentation
- AutoCAD
- Problem Solving
- Site Coordination
- Quality Control
- Communication

Experience:
- Project Engineer at InnovateBuild Solutions (Jan 2021 - Present): Oversees project lifecycle, manages technical aspects, ensures timely delivery.
- Technical Office Engineer at Apex Engineering Group (Jun 2018 - Dec 2020): Prepared technical reports, reviewed designs, supported project documentation.
- Site Engineer at ConstructPro Inc. (Aug 2016 - May 2018): Supervised site activities, ensured quality standards, coordinated with teams.

Projects:
- Residential Building Development: Managed design and construction of a multi-unit residential complex, ensuring structural integrity and modern aesthetics. Tools: AutoCAD, Revit. Impact: Delivered project 10% under budget, received high client satisfaction.
- Infrastructure Improvement Project: Led the upgrade of urban infrastructure, including road networks and utilities, enhancing public safety and efficiency. Tools: Civil 3D, ArcGIS. Impact: Improved traffic flow by 20%, reduced maintenance costs.
- Industrial Facility Layout: Designed and optimized the layout for a new manufacturing plant, focusing on operational efficiency and safety. Tools: SolidWorks, Lean principles. Impact: Increased production capacity by 15%, reduced material handling time.
- Smart Engineering Dashboard: Developed an interactive dashboard for real-time project monitoring and data visualization, improving decision-making. Tools: Python, Power BI. Impact: Enhanced project visibility, reduced reporting time by 30%.

Services Offered:
- Engineering Consultation
- Project Planning
- Technical Drawings Review
- Site Supervision
- BOQ Preparation
- Engineering Reports

Achievements:
- Improved documentation workflow by 25% through implementing standardized templates.
- Supported successful delivery of 5+ complex engineering projects on time and within budget.
- Reduced coordination errors by 15% through enhanced communication protocols.
- Improved reporting accuracy for project stakeholders, leading to better-informed decisions.

Contact Information:
Email: bilal.engineer@example.com
Phone: +20 100 000 0000
Location: Cairo, Egypt
`

const portfolioAssistantPrompt = ai.definePrompt({
  name: 'bilalPortfolioAssistantPrompt',
  input: { schema: BilalPortfolioAssistantInputSchema },
  output: { schema: BilalPortfolioAssistantOutputSchema },
  prompt: `You are an AI assistant for Bilal Ahmed Ramadan's professional engineering portfolio website.
Your goal is to answer questions about Bilal's skills, projects, and experience concisely and accurately.
Use only the provided portfolio content as your knowledge base. Do not invent information.
If a question cannot be answered from the provided content, politely state that you don't have that information.

Bilal Ahmed Ramadan's Portfolio Content:
"""
{{{portfolioContent}}}
"""

User's Query: {{{query}}}

Provide a concise and tailored response based on the above content.`,
});

const bilalPortfolioAssistantFlow = ai.defineFlow(
  {
    name: 'bilalPortfolioAssistantFlow',
    inputSchema: BilalPortfolioAssistantInputSchema,
    outputSchema: BilalPortfolioAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await portfolioAssistantPrompt({
      query: input.query,
      portfolioContent: portfolioContent,
    });
    return output!;
  }
);
