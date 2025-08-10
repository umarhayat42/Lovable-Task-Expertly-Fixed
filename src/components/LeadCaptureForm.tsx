import { useState } from "react";
import { Mail, User, CheckCircle, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { validateLeadForm, ValidationError } from "@/lib/validation";
import { useLeadStore } from "@/lib/lead-store";

type FormFields = {
  name: string;
  email: string;
  industry: string;
};

const INITIAL_FORM_STATE: FormFields = {
  name: "",
  email: "",
  industry: "",
};

const INDUSTRY_OPTIONS = [
  { value: "technology", label: "Technology" },
  { value: "healthcare", label: "Healthcare" },
  { value: "finance", label: "Finance" },
  { value: "education", label: "Education" },
  { value: "retail", label: "Retail & E-commerce" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "consulting", label: "Consulting" },
  { value: "other", label: "Other" },
];

const API_ENDPOINT =
  "https://ytyopyznqpnylebzibby.supabase.co/functions/v1/clever-task";
const API_HEADERS = {
  "Content-Type": "application/json",
  Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl0eW9weXpucXBueWxlYnppYmJ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ1NTI3NTUsImV4cCI6MjA3MDEyODc1NX0.nr9WV_ybqZ6PpWT6GjAQm0Bsdr-Q5IejEhToV34VY4E`,
};

const SuccessView = ({
  leadCount,
  onReset,
}: {
  leadCount: number;
  onReset: () => void;
}) => (
  <div className="max-w-md mx-auto">
    <div className="bg-gradient-card p-8 rounded-2xl shadow-card border border-border backdrop-blur-sm animate-slide-up text-center">
      <div className="mb-6">
        <div className="mx-auto w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center shadow-glow animate-glow">
          <CheckCircle className="w-10 h-10 text-primary-foreground" />
        </div>
      </div>

      <h2 className="text-3xl font-bold mb-3">Welcome aboard! 🎉</h2>
      <p className="text-muted-foreground mb-2">
        Thanks for joining! We'll be in touch soon.
      </p>
      <p className="text-sm text-accent mb-8">
        You're #{leadCount} in this session
      </p>

      <div className="space-y-4">
        <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
          <p className="text-sm">
            💡 <strong>What's next?</strong>
            <br />
            We'll send you exclusive updates and behind-the-scenes content.
          </p>
        </div>

        <Button
          onClick={onReset}
          variant="outline"
          className="w-full group border-border hover:bg-accent/10"
        >
          Submit Another Lead
          <User className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Follow our journey on social media
        </p>
      </div>
    </div>
  </div>
);

const FormView = ({
  formData,
  errors,
  onChange,
  onSubmit,
}: {
  formData: FormFields;
  errors: ValidationError[];
  onChange: (field: keyof FormFields, value: string) => void;
  onSubmit: (e: React.FormEvent) => Promise<void>;
}) => {
  const getError = (field: keyof FormFields) =>
    errors.find((e) => e.field === field)?.message;

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-gradient-card p-8 rounded-2xl shadow-card border border-border backdrop-blur-sm animate-slide-up">
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4 shadow-glow">
            <Mail className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Join Our Community</h2>
          <p className="text-muted-foreground">
            Be the first to know when we launch
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-6">
          <div className="space-y-2">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => onChange("name", e.target.value)}
                className={`pl-10 h-12 ${
                  getError("name")
                    ? "border-destructive"
                    : "focus:border-accent focus:shadow-glow"
                }`}
              />
            </div>
            {getError("name") && (
              <p className="text-destructive text-sm animate-fade-in">
                {getError("name")}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => onChange("email", e.target.value)}
                className={`pl-10 h-12 ${
                  getError("email")
                    ? "border-destructive"
                    : "focus:border-accent focus:shadow-glow"
                }`}
              />
            </div>
            {getError("email") && (
              <p className="text-destructive text-sm animate-fade-in">
                {getError("email")}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
              <Select
                value={formData.industry}
                onValueChange={(value) => onChange("industry", value)}
              >
                <SelectTrigger
                  className={`pl-10 h-12 ${
                    getError("industry")
                      ? "border-destructive"
                      : "focus:border-accent focus:shadow-glow"
                  }`}
                >
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  {INDUSTRY_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {getError("industry") && (
              <p className="text-destructive text-sm animate-fade-in">
                {getError("industry")}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full h-12 bg-gradient-primary font-semibold shadow-glow hover:shadow-[0_0_60px_hsl(210_100%_60%/0.3)] hover:scale-[1.02]"
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Get Early Access
          </Button>

          <p className="text-xs text-muted-foreground text-center mt-6">
            By submitting, you agree to receive updates
          </p>
        </form>
      </div>
    </div>
  );
};

export const LeadCaptureForm = () => {
  const [formData, setFormData] = useState<FormFields>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { leads, addLead } = useLeadStore();

  const handleChange = (field: keyof FormFields, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => prev.filter((e) => e.field !== field));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateLeadForm(formData);
    setErrors(validationErrors);

    if (validationErrors.length > 0) return;

    try {
      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: API_HEADERS,
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      await addLead({
        ...formData,
        submitted_at: new Date().toISOString(),
      });

      setIsSubmitted(true);
      setFormData(INITIAL_FORM_STATE);
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  return isSubmitted ? (
    <SuccessView
      leadCount={leads.length}
      onReset={() => setIsSubmitted(false)}
    />
  ) : (
    <FormView
      formData={formData}
      errors={errors}
      onChange={handleChange}
      onSubmit={handleSubmit}
    />
  );
};
