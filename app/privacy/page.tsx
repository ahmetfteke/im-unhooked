import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-950/30 to-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <a href="/" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8">
              ← Back to Home
            </a>
            <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground">Last updated: January 2025</p>
          </div>

          <div className="space-y-8">
            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle>Overview</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground space-y-4">
                <p>
                  I'm UnHooked extensions are committed to protecting your privacy.
                  All our extensions are designed to work entirely offline and do not
                  collect, transmit, or share any personal data.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle>Data Collection</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground space-y-4">
                <p>Our extensions do NOT collect:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Personal information</li>
                  <li>Browsing history</li>
                  <li>Website content</li>
                  <li>Analytics or usage data</li>
                  <li>Any data sent to external servers</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle>Local Storage</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground space-y-4">
                <p>
                  Our extensions store data locally on your device using Chrome's
                  built-in storage API. This may include:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Your extension preferences (enabled/disabled)</li>
                  <li>Blocked sites list (Site Blocker only)</li>
                  <li>Custom quotes or reasons you enter</li>
                  <li>Focus timer settings</li>
                </ul>
                <p className="mt-4">
                  This data never leaves your browser and is only used to provide
                  the extension's functionality.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle>Data Sharing</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground space-y-4">
                <p>We do not:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Sell your data to third parties</li>
                  <li>Share your data with anyone</li>
                  <li>Use your data for advertising</li>
                  <li>Track your browsing activity</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle>Permissions</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground space-y-4">
                <p>
                  Our extensions require certain browser permissions solely to function:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Storage:</strong> Save your settings locally</li>
                  <li><strong>Tabs/ActiveTab:</strong> Detect current site for features</li>
                  <li><strong>WebNavigation:</strong> Redirect blocked sites</li>
                  <li><strong>Host permissions:</strong> Modify page content to hide addictive elements</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle>Third-Party Services</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <p>
                  Our extensions do not integrate with any third-party services or APIs.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle>Open Source</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <p>
                  All our extensions are open source. You can review the code yourself
                  on our GitHub repository to verify our privacy practices.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle>Contact</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <p>
                  Questions about our privacy practices? Visit our community at{" "}
                  <a
                    href="https://reddit.com/r/imunhooked"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:underline"
                  >
                    reddit.com/r/imunhooked
                  </a>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
