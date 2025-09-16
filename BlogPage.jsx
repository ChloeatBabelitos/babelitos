import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Calendar, Clock, User, Mail, CheckCircle, BookOpen, Brain, Globe, Heart } from 'lucide-react';

const BlogPage = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
    }
  };

  const blogPosts = [
    {
      id: 1,
      title: 'The Science Behind Bilingual Brain Development in Babies',
      excerpt: 'Discover how early exposure to multiple languages shapes your baby\'s cognitive development and creates lasting advantages for learning.',
      author: 'Dr. Sarah Chen',
      date: '2024-12-15',
      readTime: '5 min read',
      category: 'Research',
      image: '/api/placeholder/400/250',
      featured: true
    },
    {
      id: 2,
      title: '5 Simple Ways to Introduce French to Your Baby at Home',
      excerpt: 'Practical tips and activities that busy parents can easily incorporate into daily routines to foster bilingual development.',
      author: 'Marie Dubois',
      date: '2024-12-12',
      readTime: '4 min read',
      category: 'Tips',
      image: '/api/placeholder/400/250'
    },
    {
      id: 3,
      title: 'Why the First 1000 Days Matter for Language Learning',
      excerpt: 'Understanding the critical window for language acquisition and how to make the most of this precious time.',
      author: 'Prof. James Wilson',
      date: '2024-12-10',
      readTime: '6 min read',
      category: 'Development',
      image: '/api/placeholder/400/250'
    },
    {
      id: 4,
      title: 'Creating a Multilingual Environment: A Parent\'s Guide',
      excerpt: 'Step-by-step strategies for building a rich linguistic environment that supports natural bilingual development.',
      author: 'Anna Rodriguez',
      date: '2024-12-08',
      readTime: '7 min read',
      category: 'Parenting',
      image: '/api/placeholder/400/250'
    },
    {
      id: 5,
      title: 'The Role of Music in Early Language Development',
      excerpt: 'How songs, rhymes, and musical toys can accelerate your baby\'s language learning journey.',
      author: 'Dr. Michael Thompson',
      date: '2024-12-05',
      readTime: '5 min read',
      category: 'Research',
      image: '/api/placeholder/400/250'
    },
    {
      id: 6,
      title: 'Common Myths About Raising Bilingual Children',
      excerpt: 'Debunking misconceptions and providing evidence-based insights about bilingual child development.',
      author: 'Dr. Elena Rossi',
      date: '2024-12-03',
      readTime: '4 min read',
      category: 'Education',
      image: '/api/placeholder/400/250'
    }
  ];

  const categories = [
    { name: 'All', icon: BookOpen, count: blogPosts.length },
    { name: 'Research', icon: Brain, count: 2 },
    { name: 'Tips', icon: Heart, count: 1 },
    { name: 'Development', icon: Globe, count: 1 },
    { name: 'Parenting', icon: User, count: 1 },
    { name: 'Education', icon: BookOpen, count: 1 }
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen pt-20">
      {/* Header Section */}
      <section className="py-16 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container-max-width section-padding">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="babelitos-text-gradient">Babelitos</span> Blog
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Expert insights, practical tips, and the latest research on bilingual child development. 
              Join our community of parents raising multilingual children.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-12 bg-muted/30">
        <div className="container-max-width section-padding">
          <Card className="max-w-2xl mx-auto border-0 shadow-lg">
            <CardContent className="p-8 text-center">
              {!isSubscribed ? (
                <>
                  <Mail className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
                  <p className="text-muted-foreground mb-6">
                    Get weekly insights on bilingual development, parenting tips, and be the first to know about Babelitos product updates.
                  </p>
                  <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                    <Input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1"
                      required
                    />
                    <Button type="submit" className="px-8">
                      Subscribe
                    </Button>
                  </form>
                  <p className="text-sm text-muted-foreground mt-4">
                    Join 500+ parents already subscribed. Unsubscribe anytime.
                  </p>
                </>
              ) : (
                <>
                  <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-500" />
                  <h3 className="text-2xl font-bold mb-4">Welcome to the Community!</h3>
                  <p className="text-muted-foreground">
                    Thank you for subscribing! You'll receive our weekly newsletter with the latest insights on bilingual child development.
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8">
        <div className="container-max-width section-padding">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Button
                  key={category.name}
                  variant={selectedCategory === category.name ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.name)}
                  className="flex items-center space-x-2"
                >
                  <IconComponent className="w-4 h-4" />
                  <span>{category.name}</span>
                  <Badge variant="secondary" className="ml-2">
                    {category.count}
                  </Badge>
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {selectedCategory === 'All' && featuredPost && (
        <section className="py-8">
          <div className="container-max-width section-padding">
            <h2 className="text-2xl font-bold mb-8 text-center">Featured Article</h2>
            <Card className="overflow-hidden border-0 shadow-xl max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <div className="absolute inset-0 babelitos-gradient opacity-20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <BookOpen className="w-16 h-16 text-primary" />
                  </div>
                </div>
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <Badge className="bg-primary text-primary-foreground">
                      {featuredPost.category}
                    </Badge>
                    <Badge variant="outline">Featured</Badge>
                  </div>
                  <CardTitle className="text-2xl mb-4 leading-tight">
                    {featuredPost.title}
                  </CardTitle>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{featuredPost.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(featuredPost.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  <Button className="w-full">Read Full Article</Button>
                </CardContent>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="py-12">
        <div className="container-max-width section-padding">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(selectedCategory === 'All' ? regularPosts : filteredPosts).map((post) => (
              <Card key={post.id} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                <div className="relative h-48">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <BookOpen className="w-12 h-12 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <Badge className="bg-secondary text-secondary-foreground">
                      {post.category}
                    </Badge>
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg mb-3 leading-tight group-hover:text-primary transition-colors duration-300">
                    {post.title}
                  </CardTitle>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <User className="w-3 h-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Load More */}
      <section className="py-8">
        <div className="container-max-width section-padding text-center">
          <Button variant="outline" size="lg" className="px-8">
            Load More Articles
          </Button>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;

