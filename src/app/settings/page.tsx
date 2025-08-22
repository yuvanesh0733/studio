
"use client";

import * as React from 'react';
import { MainLayout } from '@/components/main-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function SettingsPage() {
  const [primaryColor, setPrimaryColor] = React.useState('');

  React.useEffect(() => {
    const storedColor = localStorage.getItem('theme-primary-color') || '262.1 83.3% 57.8%';
    setPrimaryColor(storedColor);
  }, []);

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPrimaryColor(e.target.value);
  };

  const handleSave = () => {
    document.documentElement.style.setProperty('--primary', primaryColor);
    localStorage.setItem('theme-primary-color', primaryColor);
  };

  const handleReset = () => {
    const defaultColor = '262.1 83.3% 57.8%';
    setPrimaryColor(defaultColor);
    document.documentElement.style.setProperty('--primary', defaultColor);
    localStorage.removeItem('theme-primary-color');
  }

  return (
    <MainLayout>
      <div className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Settings</CardTitle>
                    <CardDescription>Customize the look and feel of your app.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="primary-color">Primary Color (HSL)</Label>
                        <p className="text-sm text-muted-foreground">
                            Enter a color in HSL format (e.g., 262.1 83.3% 57.8%).
                        </p>
                        <Input 
                            id="primary-color"
                            value={primaryColor}
                            onChange={handleColorChange}
                            placeholder="e.g., 262.1 83.3% 57.8%"
                        />
                    </div>
                    <div className="flex justify-end gap-2">
                        <Button variant="ghost" onClick={handleReset}>Reset</Button>
                        <Button onClick={handleSave}>Save</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </MainLayout>
  );
}

