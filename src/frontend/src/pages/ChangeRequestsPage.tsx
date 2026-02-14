import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { ArrowLeft, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';
import PrimaryButton from '../components/common/PrimaryButton';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { copy } from '../config/copy';

export default function ChangeRequestsPage() {
  const navigate = useNavigate();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [requestText, setRequestText] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleCopyToClipboard = async () => {
    let textToCopy = '';

    if (selectedCategories.length > 0) {
      textToCopy += `Categories: ${selectedCategories.join(', ')}\n\n`;
    }

    textToCopy += `Changes requested:\n${requestText}`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      toast.success(copy.changeRequests.successToast);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error(copy.changeRequests.errorToast);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-love-light/10 to-secondary/20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <PrimaryButton
            onClick={() => navigate({ to: '/blocks' })}
            variant="ghost"
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {copy.changeRequests.backButton}
          </PrimaryButton>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-card/80 backdrop-blur-sm rounded-3xl shadow-cute-lg p-8 md:p-12 border-2 border-love/20">
            <h1 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
              {copy.changeRequests.heading}
            </h1>
            <p className="text-center text-muted-foreground mb-8">
              {copy.changeRequests.subheading}
            </p>

            {/* Categories */}
            <div className="mb-8">
              <Label className="text-lg font-semibold mb-4 block">
                {copy.changeRequests.categoriesLabel}
              </Label>
              <div className="grid grid-cols-2 gap-4">
                {copy.changeRequests.categories.map((category) => (
                  <div key={category} className="flex items-center space-x-2">
                    <Checkbox
                      id={category}
                      checked={selectedCategories.includes(category)}
                      onCheckedChange={() => handleCategoryToggle(category)}
                    />
                    <Label
                      htmlFor={category}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {category}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Request Text */}
            <div className="mb-8">
              <Label htmlFor="request" className="text-lg font-semibold mb-4 block">
                {copy.changeRequests.requestLabel}
              </Label>
              <Textarea
                id="request"
                placeholder={copy.changeRequests.requestPlaceholder}
                value={requestText}
                onChange={(e) => setRequestText(e.target.value)}
                className="min-h-[200px] resize-none"
              />
            </div>

            {/* Copy Button */}
            <PrimaryButton
              onClick={handleCopyToClipboard}
              variant="primary"
              className="w-full gap-2"
              disabled={!requestText.trim()}
            >
              {copied ? (
                <>
                  <Check className="w-5 h-5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  {copy.changeRequests.copyButton}
                </>
              )}
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}
