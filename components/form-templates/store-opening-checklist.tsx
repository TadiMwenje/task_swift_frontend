"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Camera, Clock, CheckCircle } from "lucide-react"
import { useToast } from "@/lib/hooks/use-toast"

interface ChecklistItem {
  id: string
  title: string
  description?: string
  completed: boolean
  required: boolean
  requiresPhoto?: boolean
  requiresComment?: boolean
  comment?: string
  photoUrl?: string
}

export function StoreOpeningChecklist() {
  const { toast } = useToast()
  const [startTime, setStartTime] = useState("")
  const [completionTime, setCompletionTime] = useState("")
  const [staffMember, setStaffMember] = useState("")

  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>([
    {
      id: "1",
      title: "Unlock store entrance",
      description: "Ensure all locks are properly disengaged",
      completed: false,
      required: true,
    },
    {
      id: "2",
      title: "Disarm security system",
      description: "Enter security code and verify system is disarmed",
      completed: false,
      required: true,
    },
    {
      id: "3",
      title: "Turn on all lights",
      description: "Check all sections including storage areas",
      completed: false,
      required: true,
    },
    {
      id: "4",
      title: "Check cash registers",
      description: "Verify all registers are functioning properly",
      completed: false,
      required: true,
      requiresComment: true,
    },
    {
      id: "5",
      title: "Count opening cash float",
      description: "Verify cash float matches expected amount",
      completed: false,
      required: true,
      requiresComment: true,
    },
    {
      id: "6",
      title: "Check store temperature",
      description: "Ensure HVAC system is working and temperature is comfortable",
      completed: false,
      required: true,
      requiresComment: true,
    },
    {
      id: "7",
      title: "Inspect store cleanliness",
      description: "Check floors, displays, and customer areas",
      completed: false,
      required: true,
      requiresPhoto: true,
    },
    {
      id: "8",
      title: "Verify product displays",
      description: "Check that all displays are properly arranged",
      completed: false,
      required: false,
    },
    {
      id: "9",
      title: "Check emergency exits",
      description: "Ensure all emergency exits are clear and accessible",
      completed: false,
      required: true,
    },
    {
      id: "10",
      title: "Review daily promotions",
      description: "Verify promotional materials and pricing are correct",
      completed: false,
      required: false,
    },
  ])

  const handleItemToggle = (itemId: string) => {
    setChecklistItems((items) =>
      items.map((item) => (item.id === itemId ? { ...item, completed: !item.completed } : item)),
    )
  }

  const handleCommentChange = (itemId: string, comment: string) => {
    setChecklistItems((items) => items.map((item) => (item.id === itemId ? { ...item, comment } : item)))
  }

  const handlePhotoUpload = (itemId: string) => {
    // Simulate photo upload
    setChecklistItems((items) =>
      items.map((item) => (item.id === itemId ? { ...item, photoUrl: "/placeholder-photo.jpg" } : item)),
    )
    toast({
      title: "Photo uploaded",
      description: "Photo has been attached to the checklist item",
    })
  }

  const handleSubmit = () => {
    const requiredItems = checklistItems.filter((item) => item.required)
    const completedRequired = requiredItems.filter((item) => item.completed)

    if (completedRequired.length !== requiredItems.length) {
      toast({
        title: "Incomplete checklist",
        description: "Please complete all required items before submitting",
        variant: "destructive",
      })
      return
    }

    if (!staffMember) {
      toast({
        title: "Missing information",
        description: "Please enter the staff member name",
        variant: "destructive",
      })
      return
    }

    setCompletionTime(new Date().toLocaleTimeString())
    toast({
      title: "Checklist submitted",
      description: "Store opening checklist has been completed successfully",
    })
  }

  const completedCount = checklistItems.filter((item) => item.completed).length
  const totalCount = checklistItems.length
  const requiredCount = checklistItems.filter((item) => item.required).length
  const completedRequiredCount = checklistItems.filter((item) => item.required && item.completed).length
  const progressPercentage = (completedCount / totalCount) * 100

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Store Opening Checklist</CardTitle>
              <CardDescription>Daily store opening procedures - Complete all required items</CardDescription>
            </div>
            <Badge variant={completedRequiredCount === requiredCount ? "default" : "secondary"}>
              {completedCount}/{totalCount} Complete
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Header Information */}
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="staff">Staff Member</Label>
              <Input
                id="staff"
                value={staffMember}
                onChange={(e) => setStaffMember(e.target.value)}
                placeholder="Enter your name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="startTime">Start Time</Label>
              <Input id="startTime" type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Progress</Label>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
                <span className="text-sm font-medium">{Math.round(progressPercentage)}%</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Checklist Items */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Checklist Items</h3>
            {checklistItems.map((item) => (
              <Card key={item.id} className={`transition-all ${item.completed ? "bg-green-50 border-green-200" : ""}`}>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id={item.id}
                        checked={item.completed}
                        onCheckedChange={() => handleItemToggle(item.id)}
                        className="mt-1"
                      />
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <Label
                            htmlFor={item.id}
                            className={`font-medium cursor-pointer ${item.completed ? "line-through text-muted-foreground" : ""}`}
                          >
                            {item.title}
                          </Label>
                          {item.required && (
                            <Badge variant="outline" className="text-xs">
                              Required
                            </Badge>
                          )}
                          {item.completed && <CheckCircle className="h-4 w-4 text-green-600" />}
                        </div>
                        {item.description && (
                          <p className={`text-sm text-muted-foreground ${item.completed ? "line-through" : ""}`}>
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Additional Requirements */}
                    {(item.requiresComment || item.requiresPhoto) && (
                      <div className="ml-6 space-y-3">
                        {item.requiresComment && (
                          <div className="space-y-2">
                            <Label className="text-sm">Comments/Notes</Label>
                            <Textarea
                              value={item.comment || ""}
                              onChange={(e) => handleCommentChange(item.id, e.target.value)}
                              placeholder="Add any relevant comments or observations..."
                              className="min-h-[60px]"
                            />
                          </div>
                        )}

                        {item.requiresPhoto && (
                          <div className="space-y-2">
                            <Label className="text-sm">Photo Evidence</Label>
                            <div className="flex items-center gap-2">
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => handlePhotoUpload(item.id)}
                              >
                                <Camera className="mr-2 h-4 w-4" />
                                {item.photoUrl ? "Change Photo" : "Take Photo"}
                              </Button>
                              {item.photoUrl && (
                                <Badge variant="default" className="text-xs">
                                  Photo attached
                                </Badge>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Separator />

          {/* Summary and Submit */}
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-medium">Required Items</p>
                      <p className="text-sm text-muted-foreground">
                        {completedRequiredCount}/{requiredCount} completed
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Time</p>
                      <p className="text-sm text-muted-foreground">
                        {startTime ? `Started: ${startTime}` : "Not started"}
                        {completionTime && ` | Completed: ${completionTime}`}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline">Save Draft</Button>
              <Button onClick={handleSubmit} disabled={completedRequiredCount !== requiredCount || !staffMember}>
                Submit Checklist
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
