import React, { useState, useEffect } from 'react';
import { Box, Pagination } from '@mui/material';
import axios from 'axios';
import BlogComponent from 'src/components/Cards/Blogs';
import CreateBlogs from './CreateBlogs';

const App = () => {
    const [page, setPage] = useState(1);
    const [blogData, setBlogData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedBlog, setSelectedBlog] = useState(null);
    const blogsPerPage = 9;

    useEffect(() => {
        const fetchBlogData = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/v1/get-cards');
                if (response.data.status) {
                    const fetchedData = response.data.data.cardData.map(card => ({
                        id: card._id, // Assuming _id is the unique identifier
                        imageUrl: card.images[0],
                        title: card.title,
                        date: '',
                        description: card.description,
                    }));
                    setBlogData(fetchedData);
                }
            } catch (error) {
                console.error('Error fetching blog data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchBlogData();
    }, []);

    const handlePageChange = (event, value) => {
        setPage(value);
    };

    const handleEdit = (index) => {
        setSelectedBlog(blogData[index]);
    };

    const handleDelete = async (index) => {
        const blog = blogData[index];
        try {
            await axios.delete(`http://localhost:5000/api/v1/del-cards?cardId=${blog.id}`);
            setBlogData(blogData.filter((_, i) => i !== index));
        } catch (error) {
            console.error('Error deleting blog:', error);
        }
    };

    const handleUpdate = (updatedBlog) => {
        setBlogData(blogData.map(blog => blog.id === updatedBlog.id ? updatedBlog : blog));
    };

    const indexOfLastBlog = page * blogsPerPage;
    const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
    const currentBlogs = blogData.slice(indexOfFirstBlog, indexOfLastBlog);

    if (loading) {
        return <Box>Loading...</Box>;
    }

    return (
        <>
            <CreateBlogs
                selectedBlog={selectedBlog}
                onClose={() => setSelectedBlog(null)}
                onUpdate={handleUpdate}
            />
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 2 }}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2 }}>
                    {currentBlogs.map((blog, index) => (
                        <BlogComponent
                            key={index}
                            imageUrl={blog.imageUrl}
                            title={blog.title}
                            date={blog.date}
                            description={blog.description}
                            onEdit={() => handleEdit(index)}
                            onDelete={() => handleDelete(index)}
                        />
                    ))}
                </Box>
                <Pagination
                    count={Math.ceil(blogData.length / blogsPerPage)}
                    page={page}
                    onChange={handlePageChange}
                    shape="rounded"
                    sx={{ marginTop: 3 }}
                />
            </Box>
        </>
    );
};

export default App;