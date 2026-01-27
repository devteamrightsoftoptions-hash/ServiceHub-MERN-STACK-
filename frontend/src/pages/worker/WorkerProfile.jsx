import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useWorkerStore } from '@/stores/workerStore';
import { useToast } from '@/hooks/use-toast';
import { UploadIcon, XIcon } from 'lucide-react';

const availableSkills = [
  'Plumbing',
  'Electrical',
  'Carpentry',
  'Painting',
  'HVAC',
  'Roofing',
  'Flooring',
  'Landscaping',
];

export default function WorkerProfile() {
  const { toast } = useToast();
  const { skills, addSkill, removeSkill } = useWorkerStore();

  const [profile, setProfile] = useState({
    name: 'John Worker',
    email: 'john@worker.com',
    phone: '+1 234 567 8900',
    bio: 'Experienced professional with 10+ years in the industry',
    hourlyRate: 75,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSaveProfile = () => {
    toast({
      title: 'Profile updated',
      description: 'Your profile has been saved successfully',
    });
  };

  const handleSkillToggle = (skill) => {
    if (skills.includes(skill)) {
      removeSkill(skill);
    } else {
      addSkill(skill);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
          Worker Profile
        </h1>
        <p className="text-muted-foreground">
          Manage your professional information
        </p>
      </div>

      {/* Profile Picture */}
      <Card className="bg-background text-foreground">
        <CardHeader>
          <CardTitle className="text-foreground">Profile Picture</CardTitle>
          <CardDescription className="text-muted-foreground">
            Upload your professional photo
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center text-3xl font-heading text-secondary-foreground">
              JW
            </div>
            <Button
              variant="outline"
              className="bg-transparent text-foreground border-border hover:bg-secondary hover:text-secondary-foreground"
            >
              <UploadIcon className="w-4 h-4 mr-2" strokeWidth={1.5} />
              Upload Photo
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Basic Information */}
      <Card className="bg-background text-foreground">
        <CardHeader>
          <CardTitle className="text-foreground">Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground">Full Name</Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="bg-background text-foreground border-border"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-foreground">Phone</Label>
              <Input
                id="phone"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="bg-background text-foreground border-border"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground">Email</Label>
            <Input
              id="email"
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="bg-background text-foreground border-border"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio" className="text-foreground">Bio</Label>
            <Textarea
              id="bio"
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="bg-background text-foreground border-border min-h-24"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="rate" className="text-foreground">Hourly Rate ($)</Label>
            <Input
              id="rate"
              type="number"
              value={profile.hourlyRate}
              onChange={(e) =>
                setProfile({ ...profile, hourlyRate: Number(e.target.value) })
              }
              className="bg-background text-foreground border-border"
            />
          </div>
        </CardContent>
      </Card>

      {/* Skills */}
      <Card className="bg-background text-foreground">
        <CardHeader>
          <CardTitle className="text-foreground">Skills & Services</CardTitle>
          <CardDescription className="text-muted-foreground">
            Select the services you offer
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {availableSkills.map((skill) => (
              <Badge
                key={skill}
                className={`cursor-pointer transition-colors ${
                  skills.includes(skill)
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-transparent text-foreground border-border hover:bg-secondary hover:text-secondary-foreground'
                }`}
                variant={skills.includes(skill) ? 'default' : 'outline'}
                onClick={() => handleSkillToggle(skill)}
              >
                {skill}
                {skills.includes(skill) && (
                  <XIcon className="w-3 h-3 ml-1" strokeWidth={2} />
                )}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ID Verification */}
      <Card className="bg-background text-foreground">
        <CardHeader>
          <CardTitle className="text-foreground">ID Verification</CardTitle>
          <CardDescription className="text-muted-foreground">
            Upload your identification documents
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            variant="outline"
            className="bg-transparent text-foreground border-border hover:bg-secondary hover:text-secondary-foreground"
          >
            <UploadIcon className="w-4 h-4 mr-2" strokeWidth={1.5} />
            Upload ID Document
          </Button>
          <p className="text-sm text-muted-foreground mt-2">
            Accepted formats: JPG, PNG, PDF (max 5MB)
          </p>
        </CardContent>
      </Card>

      <Button
        onClick={handleSaveProfile}
        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
      >
        Save Profile
      </Button>
    </div>
  );
}


// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Textarea } from '@/components/ui/textarea';
// import { Badge } from '@/components/ui/badge';
// import { useWorkerStore } from '@/stores/workerStore';
// import { useToast } from '@/hooks/use-toast';
// import { UploadIcon, XIcon } from 'lucide-react';

// const availableSkills = [
//   'Plumbing',
//   'Electrical',
//   'Carpentry',
//   'Painting',
//   'HVAC',
//   'Roofing',
//   'Flooring',
//   'Landscaping',
// ];

// export default function WorkerProfile() {
//   const { toast } = useToast();
//   const { skills, addSkill, removeSkill } = useWorkerStore();

//   const [profile, setProfile] = useState({
//     name: 'John Worker',
//     email: 'john@worker.com',
//     phone: '+1 234 567 8900',
//     bio: 'Experienced professional with 10+ years in the industry',
//     hourlyRate: 75,
//   });

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const handleSaveProfile = () => {
//     toast({
//       title: 'Profile updated',
//       description: 'Your profile has been saved successfully',
//     });
//   };

//   const handleSkillToggle = (skill) => {
//     if (skills.includes(skill)) {
//       removeSkill(skill);
//     } else {
//       addSkill(skill);
//     }
//   };

//   return (
//     <div className="max-w-3xl mx-auto space-y-6">
//       <div>
//         <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
//           Worker Profile
//         </h1>
//         <p className="text-muted-foreground">
//           Manage your professional information
//         </p>
//       </div>

//       {/* Profile Picture */}
//       <Card className="bg-background text-foreground">
//         <CardHeader>
//           <CardTitle className="text-foreground">Profile Picture</CardTitle>
//           <CardDescription className="text-muted-foreground">
//             Upload your professional photo
//           </CardDescription>
//         </CardHeader>
//         <CardContent>
//           <div className="flex items-center gap-6">
//             <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center text-3xl font-heading text-secondary-foreground">
//               JW
//             </div>
//             <Button
//               variant="outline"
//               className="bg-transparent text-foreground border-border hover:bg-secondary hover:text-secondary-foreground"
//             >
//               <UploadIcon className="w-4 h-4 mr-2" strokeWidth={1.5} />
//               Upload Photo
//             </Button>
//           </div>
//         </CardContent>
//       </Card>

//       {/* Basic Information */}
//       <Card className="bg-background text-foreground">
//         <CardHeader>
//           <CardTitle className="text-foreground">Basic Information</CardTitle>
//         </CardHeader>
//         <CardContent className="space-y-4">
//           <div className="grid md:grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="name" className="text-foreground">Full Name</Label>
//               <Input
//                 id="name"
//                 value={profile.name}
//                 onChange={(e) => setProfi
