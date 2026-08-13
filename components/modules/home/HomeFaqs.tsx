import Link from "next/link"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { DEMO_EMAIL, FAQS_SECTION } from "./content"

export function HomeFaqs() {
    return (
        <section id="faq" className="scroll-mt-24 py-16 md:py-24">
            <div className="mx-auto max-w-7xl px-6">
                <div className="grid gap-12 md:grid-cols-2 md:gap-6">
                    <h2 className="text-foreground max-w-sm text-balance text-4xl font-medium tracking-tight">{FAQS_SECTION.title}</h2>

                    <div>
                        <Accordion type="single" collapsible className="w-full">
                            {FAQS_SECTION.items.map((item) => (
                                <AccordionItem key={item.id} value={item.id} className="border-dashed">
                                    <AccordionTrigger className="cursor-pointer text-base hover:no-underline">{item.question}</AccordionTrigger>
                                    <AccordionContent>
                                        <p className="text-muted-foreground text-base">{item.answer}</p>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>

                        <p className="text-muted-foreground mt-6">
                            Can&apos;t find what you&apos;re looking for? Contact our{" "}
                            <Link href={`mailto:${DEMO_EMAIL}`} className="text-primary font-medium hover:underline">
                                customer support team
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
