import { Request, Response } from 'express';
import logger from '../config/logger';
import { Post, User } from '../models';

interface AuthRequest extends Request {
  user?: {
    id: number;
    username: string;
    email: string;
  };
}

interface CreatePostRequest extends AuthRequest {
  body: {
    title: string;
    content: string;
    image?: string;
  };
}

interface UpdatePostRequest extends AuthRequest {
  body: {
    title?: string;
    content?: string;
    image?: string;
  };
}

export const createPost = async (req: CreatePostRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const { title, content, image } = req.body;

    // Create new post
    const post = await Post.create({
      title,
      content,
      image,
      userId: userId as number
    });

    res.status(201).json({
      status: 'success',
      message: 'Post created successfully',
      data: { post }
    });
  } catch (error) {
    logger.error('Error creating post:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

export const getPosts = async (req: Request, res: Response): Promise<void> => {
  try {
    // Get all posts with user information
    const posts = await Post.findAll({
      include: [
        {
          model: User,
          attributes: ['id', 'username', 'avatar']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      status: 'success',
      message: 'Posts retrieved successfully',
      data: { posts }
    });
  } catch (error) {
    logger.error('Error getting posts:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

export const getPostById = async (req: Request, res: Response): Promise<void> => {
  try {
    const postId = parseInt(req.params.id);

    // Get post by ID with user information
    const post = await Post.findByPk(postId, {
      include: [
        {
          model: User,
          attributes: ['id', 'username', 'avatar']
        }
      ]
    });

    if (!post) {
      res.status(404).json({ status: 'error', message: 'Post not found' });
      return;
    }

    res.status(200).json({
      status: 'success',
      message: 'Post retrieved successfully',
      data: { post }
    });
  } catch (error) {
    logger.error('Error getting post:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

export const updatePost = async (req: UpdatePostRequest, res: Response): Promise<void> => {
  try {
    const postId = parseInt(req.params.id);
    const userId = req.user?.id;
    const { title, content, image } = req.body;

    // Find post by ID
    const post = await Post.findByPk(postId);

    if (!post) {
      res.status(404).json({ status: 'error', message: 'Post not found' });
      return;
    }

    // Check if user is the author of the post
    if (post.userId !== userId) {
      res.status(403).json({ status: 'error', message: 'You don\'t have permission to update this post' });
      return;
    }

    // Update post fields
    if (title !== undefined) post.title = title;
    if (content !== undefined) post.content = content;
    if (image !== undefined) post.image = image;

    // Save changes
    await post.save();

    res.status(200).json({
      status: 'success',
      message: 'Post updated successfully',
      data: { post }
    });
  } catch (error) {
    logger.error('Error updating post:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};

export const deletePost = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const postId = parseInt(req.params.id);
    const userId = req.user?.id;

    // Find post by ID
    const post = await Post.findByPk(postId);

    if (!post) {
      res.status(404).json({ status: 'error', message: 'Post not found' });
      return;
    }

    // Check if user is the author of the post
    if (post.userId !== userId) {
      res.status(403).json({ status: 'error', message: 'You don\'t have permission to delete this post' });
      return;
    }

    // Delete post
    await post.destroy();

    res.status(200).json({
      status: 'success',
      message: 'Post deleted successfully'
    });
  } catch (error) {
    logger.error('Error deleting post:', error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  }
};
