import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { PlusIcon, Trash2Icon, EditIcon } from 'lucide-react';

const mockCategories = [
  { id: '1', name: 'Plumber', description: 'Pipe repairs and installations', workerCount: 45 },
  { id: '2', name: 'Electrician', description: 'Electrical work and repairs', workerCount: 38 },
  { id: '3', name: 'Carpenter', description: 'Woodwork and furniture', workerCount: 29 },
];

export default function AdminCategories() {
  const { toast } = useToast();
  const [categories, setCategories] = useState(mockCategories);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: '', description: '' });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleAddCategory = (e) => {
    e.preventDefault();

    const category = {
      id: Date.now().toString(),
      name: newCategory.name,
      description: newCategory.description,
      workerCount: 0,
    };

    setCategories([...categories, category]);
    setNewCategory({ name: '', description: '' });
    setShowAddForm(false);

    toast({
      title: 'Category added',
      description: 'New service category created successfully',
    });
  };

  const handleDeleteCategory = (id) => {
    setCategories(categories.filter((cat) => cat.id !== id));
    toast({
      title: 'Category deleted',
      description: 'Service category removed successfully',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
            Service Categories
          </h1>
          <p className="text-muted-foreground">
            Manage available service categories
          </p>
        </div>

        {!showAddForm && (
          <Button
            onClick={() => setShowAddForm(true)}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <PlusIcon className="w-5 h-5 mr-2" strokeWidth={1.5} />
            Add Category
          </Button>
        )}
      </div>

      {showAddForm && (
        <Card className="bg-background text-foreground">
          <CardHeader>
            <CardTitle className="text-foreground">Add New Category</CardTitle>
            <CardDescription className="text-muted-foreground">
              Create a new service category
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleAddCategory} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground">
                  Category Name
                </Label>
                <Input
                  id="name"
                  placeholder="e.g., Plumber"
                  value={newCategory.name}
                  onChange={(e) =>
                    setNewCategory({ ...newCategory, name: e.target.value })
                  }
                  className="bg-background text-foreground border-border"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-foreground">
                  Description
                </Label>
                <Input
                  id="description"
                  placeholder="Brief description of the service"
                  value={newCategory.description}
                  onChange={(e) =>
                    setNewCategory({ ...newCategory, description: e.target.value })
                  }
                  className="bg-background text-foreground border-border"
                  required
                />
              </div>

              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 bg-transparent text-foreground border-border hover:bg-secondary hover:text-secondary-foreground"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Add Category
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <Card key={category.id} className="bg-background text-foreground">
            <CardHeader>
              <CardTitle className="text-foreground">{category.name}</CardTitle>
              <CardDescription className="text-muted-foreground">
                {category.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                {category.workerCount} active workers
              </p>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-transparent text-foreground border-border hover:bg-secondary hover:text-secondary-foreground"
                >
                  <EditIcon className="w-4 h-4 mr-2" strokeWidth={1.5} />
                  Edit
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 bg-transparent text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                  onClick={() => handleDeleteCategory(category.id)}
                >
                  <Trash2Icon className="w-4 h-4 mr-2" strokeWidth={1.5} />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';
// import { PlusIcon, Trash2Icon, EditIcon } from 'lucide-react';

// const mockCategories = [
//   { id: '1', name: 'Plumber', description: 'Pipe repairs and installations', workerCount: 45 },
//   { id: '2', name: 'Electrician', description: 'Electrical work and repairs', workerCount: 38 },
//   { id: '3', name: 'Carpenter', description: 'Woodwork and furniture', workerCount: 29 },
// ];

// export default function AdminCategories() {
//   const { toast } = useToast();
//   const [categories, setCategories] = useState(mockCategories);
//   const [showAddForm, setShowAddForm] = useState(false);
//   const [newCategory, setNewCategory] = useState({ name: '', description: '' });

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const handleAddCategory = (e) => {
//     e.preventDefault();

//     const category = {
//       id: Date.now().toString(),
//       name: newCategory.name,
//       description: newCategory.description,
//       workerCount: 0,
//     };

//     setCategories([...categories, category]);
//     setNewCategory({ name: '', description: '' });
//     setShowAddForm(false);

//     toast({
//       title: 'Category added',
//       description: 'New service category created successfully',
//     });
//   };

//   const handleDeleteCategory = (id) => {
//     setCategories(categories.filter((cat) => cat.id !== id));
//     toast({
//       title: 'Category deleted',
//       description: 'Service category removed successfully',
//     });
//   };

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
//             Service Categories
//           </h1>
//           <p className="text-muted-foreground">
//             Manage available service categories
//           </p>
//         </div>

//         {!showAddForm && (
//           <Button
//             onClick={() => setShowAddForm(true)}
//             className="bg-primary text-primary-foreground hover:bg-primary/90"
//           >
//             <PlusIcon className="w-5 h-5 mr-2" strokeWidth={1.5} />
//             Add Category
//           </Button>
//         )}
//       </div>

//       {showAddForm && (
//         <Card className="bg-background text-foreground">
//           <CardHeader>
//             <CardTitle className="text-foreground">Add New Category</CardTitle>
//             <CardDescription className="text-muted-foreground">
//               Create a new service category
//             </CardDescription>
//           </CardHeader>

//           <CardContent>
//             <form onSubmit={handleAddCategory} className=
