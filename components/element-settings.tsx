import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ElementSettings = ({ selectedElement, onUpdate, onUpdateContent }) => {
  if (!selectedElement) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Select an element to view its settings.</p>
        </CardContent>
      </Card>
    );
  }

  const handleSettingChange = (property, value) => {
    onUpdate({ ...selectedElement.settings, [property]: value });
  };

  const handleContentChange = (property, value) => {
    onUpdateContent({ ...selectedElement.content, [property]: value });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{selectedElement.type} Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label>ID</Label>
          <Input value={selectedElement.id} readOnly />
        </div>

        {(selectedElement.type === 'heading' || selectedElement.type === 'text') && (
          <div>
            <Label>Content</Label>
            <Textarea
              value={selectedElement.content.text}
              onChange={(e) => handleContentChange('text', e.target.value)}
            />
          </div>
        )}

        {selectedElement.type === 'heading' && (
          <div>
            <Label>Level</Label>
            <Select
              value={selectedElement.content.level}
              onValueChange={(value) => handleContentChange('level', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">H1</SelectItem>
                <SelectItem value="2">H2</SelectItem>
                <SelectItem value="3">H3</SelectItem>
                <SelectItem value="4">H4</SelectItem>
                <SelectItem value="5">H5</SelectItem>
                <SelectItem value="6">H6</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        <div>
          <Label>Font Size</Label>
          <Input
            type="text"
            value={selectedElement.settings.fontSize || ''}
            onChange={(e) => handleSettingChange('fontSize', e.target.value)}
          />
        </div>

        <div>
          <Label>Color</Label>
          <Input
            type="color"
            value={selectedElement.settings.color || '#000000'}
            onChange={(e) => handleSettingChange('color', e.target.value)}
          />
        </div>

        <div>
          <Label>Background Color</Label>
          <Input
            type="color"
            value={selectedElement.settings.backgroundColor || '#ffffff'}
            onChange={(e) => handleSettingChange('backgroundColor', e.target.value)}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default ElementSettings;