import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { Badge } from '../ui/badge';
import { ShoppingBag, Bell, CheckCircle, Star, Globe, Heart, Brain, Gift, Users, Calendar } from 'lucide-react';

// Import product images
import productImage1 from '../../assets/Untitled_2x(29).png';
import productImage2 from '../../assets/Untitled_2x(30).png';
import productImage3 from '../../assets/Untitled_2x(31).png';

const ShopPage = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    country: '',
    childAge: '',
    languages: [],
    newsletter: true,
    updates: true
  });
  const [isRegistered, setIsRegistered] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleLanguageChange = (language, checked) => {
    setFormData(prev => ({
      ...prev,
      languages: checked 
        ? [...prev.languages, language]
        : prev.languages.filter(lang => lang !== language)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsRegistered(true);
  };

  const upcomingProducts = [
    {
      id: 1,
      name: 'Babelitos SoftSpeak Blocks',
      description: 'Interactive soft blocks that teach colors, shapes, and numbers in multiple languages through touch and sound.',
      image: productImage1,
      ageRange: '6-18 months',
      languages: ['English', 'French', 'Spanish', 'German'],
      features: ['Soft & Safe', 'Voice Recognition', 'Multiple Languages', 'Cognitive Development'],
      estimatedPrice: '€39.99',
      launchDate: 'Q1 2025'
    },
    {
      id: 2,
      name: 'Babelitos Melody Learning Station',
      description: 'Musical activity table with bilingual songs, sounds, and interactive learning games.',
      image: productImage2,
      ageRange: '12-36 months',
      languages: ['English', 'French', 'Italian', 'Portuguese'],
      features: ['Musical Learning', 'Interactive Games', 'Adjustable Height', 'Social Play'],
      estimatedPrice: '€79.99',
      launchDate: 'Q1 2025'
    },
    {
      id: 3,
      name: 'Babelitos SmartSort Learning Cube',
      description: 'Shape-sorting cube with bilingual feedback, encouraging problem-solving and language development.',
      image: productImage3,
      ageRange: '18-36 months',
      languages: ['English', 'French', 'Dutch', 'Swedish'],
      features: ['Shape Recognition', 'Problem Solving', 'Bilingual Feedback', 'Motor Skills'],
      estimatedPrice: '€49.99',
      launchDate: 'Q2 2025'
    }
  ];

  const countries = [
    'France', 'Germany', 'Spain', 'Italy', 'Netherlands', 'Belgium', 
    'Luxembourg', 'Switzerland', 'Austria', 'Portugal', 'Sweden', 'Other'
  ];

  const childAges = [
    '0-6 months', '6-12 months', '12-18 months', '18-24 months', '24-36 months', 'Planning ahead'
  ];

  const availableLanguages = [
    'English', 'French', 'Spanish', 'German', 'Italian', 'Portuguese', 'Dutch', 'Swedish'
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Header Section */}
      <section className="py-16 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container-max-width section-padding">
          <div className="text-center max-w-4xl mx-auto">
            <ShoppingBag className="w-16 h-16 mx-auto mb-6 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="babelitos-text-gradient">Babelitos</span> Shop
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Our innovative bilingual educational toys are coming soon! Register your interest to be the first to know when they're available and secure early access.
            </p>
            <div className="flex items-center justify-center space-x-6 text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Launch: Q1 2025</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>500+ Families Registered</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      {!isRegistered ? (
        <section className="py-16">
          <div className="container-max-width section-padding">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Form */}
              <Card className="border-0 shadow-xl">
                <CardHeader className="text-center pb-8">
                  <Bell className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <CardTitle className="text-2xl">Get Notified First</CardTitle>
                  <p className="text-muted-foreground">
                    Register your interest and be among the first families to experience Babelitos toys.
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange('lastName', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="country">Country</Label>
                        <Select value={formData.country} onValueChange={(value) => handleInputChange('country', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your country" />
                          </SelectTrigger>
                          <SelectContent>
                            {countries.map((country) => (
                              <SelectItem key={country} value={country}>
                                {country}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="childAge">Child's Age</Label>
                        <Select value={formData.childAge} onValueChange={(value) => handleInputChange('childAge', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select age range" />
                          </SelectTrigger>
                          <SelectContent>
                            {childAges.map((age) => (
                              <SelectItem key={age} value={age}>
                                {age}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label>Languages of Interest</Label>
                      <div className="grid grid-cols-2 gap-3">
                        {availableLanguages.map((language) => (
                          <div key={language} className="flex items-center space-x-2">
                            <Checkbox
                              id={language}
                              checked={formData.languages.includes(language)}
                              onCheckedChange={(checked) => handleLanguageChange(language, checked)}
                            />
                            <Label htmlFor={language} className="text-sm">
                              {language}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="newsletter"
                          checked={formData.newsletter}
                          onCheckedChange={(checked) => handleInputChange('newsletter', checked)}
                        />
                        <Label htmlFor="newsletter" className="text-sm">
                          Subscribe to our newsletter for parenting tips and bilingual development insights
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="updates"
                          checked={formData.updates}
                          onCheckedChange={(checked) => handleInputChange('updates', checked)}
                        />
                        <Label htmlFor="updates" className="text-sm">
                          Receive product updates and early access notifications
                        </Label>
                      </div>
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      Register My Interest
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      By registering, you agree to receive updates about Babelitos products. You can unsubscribe at any time.
                    </p>
                  </form>
                </CardContent>
              </Card>

              {/* Benefits */}
              <div className="space-y-8">
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center">
                      <Gift className="w-6 h-6 mr-2 text-primary" />
                      Early Access Benefits
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">Be the first to purchase when products launch</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">Exclusive 15% early bird discount</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">Free shipping on your first order</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">Access to limited edition colors and designs</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">Weekly newsletter with expert parenting tips</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/5 to-accent/5">
                  <CardContent className="p-6 text-center">
                    <div className="flex justify-center space-x-2 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground italic mb-4">
                      "I can't wait for these toys to launch! The concept is exactly what we need for our multilingual family."
                    </p>
                    <p className="text-sm font-semibold">- Sarah M., Paris</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="py-16">
          <div className="container-max-width section-padding">
            <Card className="max-w-2xl mx-auto border-0 shadow-xl text-center">
              <CardContent className="p-12">
                <CheckCircle className="w-16 h-16 mx-auto mb-6 text-green-500" />
                <h2 className="text-3xl font-bold mb-4">Welcome to the Babelitos Family!</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Thank you for registering your interest. You're now part of our exclusive community of families waiting for the launch.
                </p>
                <div className="bg-muted/50 rounded-lg p-6 mb-6">
                  <h3 className="font-semibold mb-2">What happens next?</h3>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• You'll receive a confirmation email shortly</li>
                    <li>• We'll keep you updated on our product development</li>
                    <li>• You'll get early access when we launch in Q1 2025</li>
                    <li>• Enjoy your exclusive 15% early bird discount</li>
                  </ul>
                </div>
                <Button 
                  onClick={() => setIsRegistered(false)} 
                  variant="outline"
                  className="mr-4"
                >
                  Register Another Family Member
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* Upcoming Products */}
      <section className="py-16 bg-muted/30">
        <div className="container-max-width section-padding">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Coming Soon: <span className="babelitos-text-gradient">Our Product Line</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover our carefully designed bilingual educational toys that will transform how babies learn languages.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {upcomingProducts.map((product) => (
              <Card key={product.id} className="border-0 shadow-lg overflow-hidden">
                <div className="relative h-64">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary text-primary-foreground">
                      {product.launchDate}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary">
                      {product.ageRange}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-2 flex items-center">
                        <Globe className="w-4 h-4 mr-1" />
                        Languages
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {product.languages.map((lang) => (
                          <Badge key={lang} variant="outline" className="text-xs">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-sm mb-2 flex items-center">
                        <Heart className="w-4 h-4 mr-1" />
                        Key Features
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {product.features.map((feature) => (
                          <Badge key={feature} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <span className="text-lg font-bold text-primary">
                        {product.estimatedPrice}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        Estimated Price
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ShopPage;

