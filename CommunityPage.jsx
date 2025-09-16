import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Users, MessageSquare, Heart, Share2, Clock, MapPin, Globe, Baby, BookOpen, Star, Plus, Send } from 'lucide-react';

const CommunityPage = () => {
  const [newPost, setNewPost] = useState({ title: '', content: '' });
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Marie Dubois',
      location: 'Paris, France',
      avatar: 'MD',
      timestamp: '2 hours ago',
      title: 'Tips for introducing French to my 8-month-old?',
      content: 'Hello everyone! I\'m looking for practical advice on how to start introducing French to my baby. We speak English at home but I want her to be bilingual. Any suggestions for daily activities or routines?',
      likes: 12,
      comments: 8,
      tags: ['French', 'Tips', 'Beginner'],
      category: 'Language Learning'
    },
    {
      id: 2,
      author: 'Carlos Rodriguez',
      location: 'Barcelona, Spain',
      avatar: 'CR',
      timestamp: '5 hours ago',
      title: 'Success story: My 18-month-old is speaking three languages!',
      content: 'I wanted to share our journey with trilingual development. My daughter now says words in Spanish, English, and Catalan. The key was consistency and making it fun through songs and games. Happy to answer questions!',
      likes: 28,
      comments: 15,
      tags: ['Success Story', 'Trilingual', 'Toddler'],
      category: 'Success Stories'
    },
    {
      id: 3,
      author: 'Anna Schmidt',
      location: 'Berlin, Germany',
      avatar: 'AS',
      timestamp: '1 day ago',
      title: 'Recommended bilingual books for 12-month-olds?',
      content: 'Can anyone recommend good bilingual picture books for a 1-year-old? Looking for German-English books that are engaging and age-appropriate. Thanks in advance!',
      likes: 9,
      comments: 12,
      tags: ['Books', 'German', 'Resources'],
      category: 'Resources'
    },
    {
      id: 4,
      author: 'Sophie Laurent',
      location: 'Lyon, France',
      avatar: 'SL',
      timestamp: '2 days ago',
      title: 'Dealing with language mixing - is it normal?',
      content: 'My 2-year-old often mixes French and English in the same sentence. Should I be concerned or is this part of normal bilingual development? Looking for reassurance and advice from other parents.',
      likes: 18,
      comments: 22,
      tags: ['Development', 'Concerns', 'Mixing'],
      category: 'Development'
    }
  ]);

  const [newComment, setNewComment] = useState('');

  const categories = [
    { name: 'All Posts', icon: MessageSquare, count: posts.length },
    { name: 'Language Learning', icon: Globe, count: 1 },
    { name: 'Success Stories', icon: Star, count: 1 },
    { name: 'Resources', icon: BookOpen, count: 1 },
    { name: 'Development', icon: Baby, count: 1 }
  ];

  const [selectedCategory, setSelectedCategory] = useState('All Posts');

  const filteredPosts = selectedCategory === 'All Posts' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  const handleNewPost = (e) => {
    e.preventDefault();
    if (newPost.title && newPost.content) {
      const post = {
        id: posts.length + 1,
        author: 'You',
        location: 'Your Location',
        avatar: 'YO',
        timestamp: 'Just now',
        title: newPost.title,
        content: newPost.content,
        likes: 0,
        comments: 0,
        tags: ['New'],
        category: 'General'
      };
      setPosts([post, ...posts]);
      setNewPost({ title: '', content: '' });
    }
  };

  const handleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.likes + 1 }
        : post
    ));
  };

  const communityStats = [
    { label: 'Active Members', value: '1,247', icon: Users },
    { label: 'Posts This Week', value: '89', icon: MessageSquare },
    { label: 'Countries Represented', value: '23', icon: MapPin },
    { label: 'Languages Discussed', value: '15', icon: Globe }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Header Section */}
      <section className="py-16 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container-max-width section-padding">
          <div className="text-center max-w-4xl mx-auto">
            <Users className="w-16 h-16 mx-auto mb-6 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="babelitos-text-gradient">Babelitos</span> Community
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Connect with parents from around the world who are raising multilingual children. Share experiences, ask questions, and support each other on this amazing journey.
            </p>
          </div>

          {/* Community Stats */}
          <div className="grid md:grid-cols-4 gap-6 mt-12">
            {communityStats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <Card key={index} className="text-center border-0 shadow-lg">
                  <CardContent className="p-6">
                    <IconComponent className="w-8 h-8 mx-auto mb-3 text-primary" />
                    <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <div className="container-max-width section-padding py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Categories */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Categories
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {categories.map((category) => {
                  const IconComponent = category.icon;
                  return (
                    <Button
                      key={category.name}
                      variant={selectedCategory === category.name ? "default" : "ghost"}
                      className="w-full justify-start"
                      onClick={() => setSelectedCategory(category.name)}
                    >
                      <IconComponent className="w-4 h-4 mr-2" />
                      <span className="flex-1 text-left">{category.name}</span>
                      <Badge variant="secondary" className="ml-2">
                        {category.count}
                      </Badge>
                    </Button>
                  );
                })}
              </CardContent>
            </Card>

            {/* Community Guidelines */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Heart className="w-5 h-5 mr-2" />
                  Community Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Be respectful and supportive of all parents</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Share experiences and ask questions freely</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>No spam or promotional content</span>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span>Keep discussions relevant to multilingual parenting</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* New Post Form */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Plus className="w-5 h-5 mr-2" />
                  Share with the Community
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleNewPost} className="space-y-4">
                  <Input
                    placeholder="What's your question or story?"
                    value={newPost.title}
                    onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                  />
                  <Textarea
                    placeholder="Share your thoughts, experiences, or questions with the community..."
                    rows={4}
                    value={newPost.content}
                    onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                  />
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-muted-foreground">
                      Be kind and helpful to fellow parents
                    </p>
                    <Button type="submit">
                      <Send className="w-4 h-4 mr-2" />
                      Post
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Posts */}
            <div className="space-y-6">
              {filteredPosts.map((post) => (
                <Card key={post.id} className="border-0 shadow-lg">
                  <CardContent className="p-6">
                    {/* Post Header */}
                    <div className="flex items-start space-x-4 mb-4">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {post.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold">{post.author}</h3>
                          <Badge variant="outline" className="text-xs">
                            {post.category}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-3 h-3" />
                            <span>{post.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{post.timestamp}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Post Content */}
                    <div className="mb-4">
                      <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
                      <p className="text-muted-foreground leading-relaxed">{post.content}</p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          #{tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Post Actions */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="flex items-center space-x-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleLike(post.id)}
                          className="text-muted-foreground hover:text-primary"
                        >
                          <Heart className="w-4 h-4 mr-1" />
                          {post.likes}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-muted-foreground hover:text-primary"
                        >
                          <MessageSquare className="w-4 h-4 mr-1" />
                          {post.comments}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-muted-foreground hover:text-primary"
                        >
                          <Share2 className="w-4 h-4 mr-1" />
                          Share
                        </Button>
                      </div>
                    </div>

                    {/* Comment Section Preview */}
                    {post.comments > 0 && (
                      <div className="mt-4 pt-4 border-t">
                        <Button variant="ghost" size="sm" className="text-primary">
                          View all {post.comments} comments
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center">
              <Button variant="outline" size="lg">
                Load More Posts
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Join Community CTA */}
      <section className="py-16 babelitos-gradient text-white">
        <div className="container-max-width section-padding text-center">
          <Users className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join Our Growing Community
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Connect with over 1,200 parents from 23 countries who are raising multilingual children. 
            Share your journey, get support, and celebrate milestones together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90">
              Create Your Profile
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              Browse Community
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CommunityPage;

