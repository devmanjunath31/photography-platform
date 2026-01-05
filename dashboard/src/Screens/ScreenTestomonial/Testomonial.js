import React, { useEffect, useState } from 'react';
import { Box, Pagination, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import TestimonialComponent from 'src/components/Cards/Testomaonial';
import CreateTestimonials from './CreateTestomonials';
import { addTestimonial, deleteTestimonial, fetchTestimonials, updateTestimonial } from 'src/store/slices/testimonialSlice';

const Testomonial = () => {
    const dispatch = useDispatch();
    const { testimonials, status, error } = useSelector((state) => state.testimonial);
    const [page, setPage] = useState(1);
    const [editingTestimonial, setEditingTestimonial] = useState(null);
    const testimonialsPerPage = 9;

    useEffect(() => {
        dispatch(fetchTestimonials());
    }, [dispatch]);

    const handlePageChange = (event, value) => {
        setPage(value);
    };

    const handleDelete = (id) => {
        dispatch(deleteTestimonial(id));
    };

    const handleEdit = (testimonial) => {
        setEditingTestimonial(testimonial);
    };

    const handleSaveEdit = (updatedTestimonial) => {
        const formData = new FormData();
        formData.append('name', updatedTestimonial.name);
        formData.append('opinion', updatedTestimonial.opinion);
        if (updatedTestimonial.images) {
            formData.append('images', updatedTestimonial.images);
        }
        
        if (editingTestimonial) {
            dispatch(updateTestimonial({ id: editingTestimonial._id, formData })).then(() => {
                dispatch(fetchTestimonials());
            });
        } else {
            dispatch(addTestimonial(formData)).then(() => {
                dispatch(fetchTestimonials());
            });
        }
        setEditingTestimonial(null);
    };

    const opinions = testimonials || [];

    const indexOfLastTestimonial = page * testimonialsPerPage;
    const indexOfFirstTestimonial = indexOfLastTestimonial - testimonialsPerPage;
    const currentTestimonials = opinions.slice(indexOfFirstTestimonial, indexOfLastTestimonial);

    console.log("currentTestimonials", currentTestimonials)

    if (status === 'loading') {
        return <Box>Loading...</Box>;
    }

    if (status === 'failed') {
        return <Box>{error}</Box>;
    }

    return (
        <>
            <CreateTestimonials onAdd={handleSaveEdit} editingTestimonial={editingTestimonial} />
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 2 }}>
                <Typography variant="h4" fontWeight="bold" mb={4} color="secondary.main">What Our Clients Say</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2 }}>
                    {currentTestimonials.map((testimonial) => (
                        <TestimonialComponent
                            key={testimonial._id}
                            avatarUrl={testimonial.images[0]} // Use the first image in the array
                            fullName={testimonial.name} // Use the name directly
                            testimonial={testimonial.opinion} // Use the opinion directly
                            onDelete={() => handleDelete(testimonial._id)}
                            onEdit={() => handleEdit(testimonial)}
                        />
                    ))}
                </Box>
                <Pagination
                    count={Math.ceil(opinions.length / testimonialsPerPage)}
                    page={page}
                    onChange={handlePageChange}
                    shape="rounded"
                    sx={{ marginTop: 3 }}
                />
            </Box>
        </>
    );
};

export default Testomonial;
