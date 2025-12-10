import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { profileData } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Mail, MapPin, Github, Linkedin, Twitter, Send, Loader2 } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const socialLinks = [
  { icon: Github, href: profileData.social.github, label: 'GitHub' },
  { icon: Linkedin, href: profileData.social.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: profileData.social.twitter, label: 'Twitter' },
];

export default function Contact() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return apiRequest('POST', '/api/contact', data);
    },
    onSuccess: () => {
      setSubmitted(true);
      form.reset();
      toast({
        title: 'Message sent!',
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <span className="font-mono text-sm text-neon-cyan tracking-wider uppercase" data-testid="text-contact-subtitle">
            Get in touch
          </span>
          <h1 className="font-mono text-4xl md:text-5xl font-bold text-foreground mt-2" data-testid="text-contact-title">
            Let's <span className="text-neon-pink neon-text-pink">Connect</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto" data-testid="text-contact-description">
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 bg-card border-border/50" data-testid="card-contact-info">
              <h2 className="font-mono text-lg font-semibold text-foreground mb-4" data-testid="text-contact-info-heading">
                Contact Info
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4" data-testid="contact-info-email">
                  <div className="p-2 rounded-lg bg-neon-pink/10">
                    <Mail className="w-5 h-5 text-neon-pink" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground" data-testid="text-contact-email-label">Email</p>
                    <a 
                      href={`mailto:${profileData.email}`}
                      className="text-foreground hover:text-neon-pink transition-colors"
                      data-testid="link-contact-email"
                    >
                      {profileData.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4" data-testid="contact-info-location">
                  <div className="p-2 rounded-lg bg-neon-cyan/10">
                    <MapPin className="w-5 h-5 text-neon-cyan" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground" data-testid="text-contact-location-label">Location</p>
                    <p className="text-foreground" data-testid="text-contact-location">{profileData.location}</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card border-border/50" data-testid="card-social-links">
              <h2 className="font-mono text-lg font-semibold text-foreground mb-4" data-testid="text-social-links-heading">
                Social Links
              </h2>
              
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-lg bg-muted/50 text-muted-foreground hover:text-neon-pink hover:bg-neon-pink/10 transition-all duration-200"
                    aria-label={social.label}
                    data-testid={`link-contact-social-${social.label.toLowerCase()}`}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </Card>
          </div>

          <div className="lg:col-span-3">
            <Card className="p-8 bg-card border-border/50" data-testid="card-contact-form">
              {submitted ? (
                <div className="text-center py-8" data-testid="message-success">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neon-lime/20 flex items-center justify-center neon-glow-lime">
                    <Send className="w-8 h-8 text-neon-lime" />
                  </div>
                  <h2 className="font-mono text-2xl font-bold text-foreground mb-2" data-testid="text-success-title">
                    Message Sent!
                  </h2>
                  <p className="text-muted-foreground mb-6" data-testid="text-success-message">
                    Thanks for reaching out. I'll get back to you as soon as possible.
                  </p>
                  <Button
                    variant="secondary"
                    onClick={() => setSubmitted(false)}
                    data-testid="button-send-another"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-mono text-sm uppercase tracking-wider text-neon-cyan">
                            Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your name"
                              className="bg-muted/30 border-border/50 focus:border-neon-pink focus:ring-neon-pink/20"
                              data-testid="input-name"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-mono text-sm uppercase tracking-wider text-neon-cyan">
                            Email
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="your@email.com"
                              className="bg-muted/30 border-border/50 focus:border-neon-pink focus:ring-neon-pink/20"
                              data-testid="input-email"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-mono text-sm uppercase tracking-wider text-neon-cyan">
                            Message
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell me about your project..."
                              rows={5}
                              className="bg-muted/30 border-border/50 focus:border-neon-pink focus:ring-neon-pink/20 resize-none"
                              data-testid="input-message"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full font-mono gap-2"
                      disabled={mutation.isPending}
                      data-testid="button-submit"
                    >
                      {mutation.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
