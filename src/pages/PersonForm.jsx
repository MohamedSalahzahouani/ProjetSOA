import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { PersonService } from '../services/api';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

const PersonForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({ name: '', age: '' });
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(isEditMode);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isEditMode) loadPerson();
    }, [id]);

    const loadPerson = async () => {
        try {
            const person = await PersonService.getById(id);
            setFormData({ name: person.name || '', age: person.age || '' });
        } catch (err) {
            setError("Erreur chargement. Vérifiez que Tomcat est lancé.");
        } finally {
            setInitialLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const payload = {
                ...formData,
                age: formData.age ? parseInt(formData.age, 10) : 0
            };

            if (isEditMode) {
                await PersonService.update(id, payload);
            } else {
                await PersonService.create(payload);
            }
            navigate('/');
        } catch (err) {
            setError("Erreur lors de la sauvegarde.");
        } finally {
            setLoading(false);
        }
    };

    if (initialLoading) return <div className="container" style={{ padding: '2rem' }}>Chargement...</div>;

    return (
        <div className="container fade-in">
            <Link to="/" className="btn btn-secondary" style={{ marginBottom: '1rem', display: 'inline-flex' }}>
                <ArrowLeftIcon style={{ width: '20px' }} /> Retour
            </Link>

            <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h2>{isEditMode ? 'Modifier' : 'Ajouter'} une personne</h2>
                {error && <div className="error-banner">{error}</div>}

                <form onSubmit={handleSubmit} className="flex-col gap-4">
                    <div>
                        <label>Nom</label>
                        <input type="text" name="name" className="input-field"
                            value={formData.name} onChange={handleChange} required />
                    </div>
                    <div>
                        <label>Age</label>
                        <input type="number" name="age" className="input-field"
                            value={formData.age} onChange={handleChange} />
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Sauvegarde...' : 'Valider'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PersonForm;