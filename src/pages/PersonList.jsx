import React, { useEffect, useState } from 'react';
import { PersonService } from '../services/api';
import { Link } from 'react-router-dom';
import { MagnifyingGlassIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';

const PersonList = () => {
    const [persons, setPersons] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => { loadPersons(); }, []);

    const loadPersons = async () => {
        try {
            const data = await PersonService.getAll();
            setPersons(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Voulez-vous supprimer cet ID " + id + " ?")) {
            try {
                await PersonService.delete(id);
                setPersons(persons.filter(p => p.id !== id));
            } catch (err) { alert("Erreur suppression"); }
        }
    };

    // Filtrage côté client pour réactivité immédiate
    const filteredPersons = persons.filter(p =>
        p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        String(p.id).includes(searchTerm)
    );

    return (
        <div className="container fade-in">
            <div className="flex-between mb-6">
                <h1>Annuaire</h1>
                <div className="input-group" style={{ maxWidth: '300px' }}>
                    <input type="text" className="input-field" placeholder="Rechercher..."
                        value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    <MagnifyingGlassIcon style={{ width: '20px', position: 'absolute', right: '10px', top: '10px', color: '#999' }} />
                </div>
            </div>

            {loading ? <p>Chargement...</p> : (
                <div className="grid">
                    {filteredPersons.map(p => (
                        <div key={p.id} className="card flex-col">
                            <div className="flex-row">
                                <div style={{ width: '40px', height: '40px', background: '#e0e7ff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5', fontWeight: 'bold' }}>
                                    {p.name?.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h3>{p.name}</h3>
                                    <span className="text-sm text-muted">ID: {p.id}</span>
                                </div>
                            </div>
                            <p>Age: {p.age}</p>
                            <div className="flex-row" style={{ marginTop: 'auto', gap: '10px' }}>
                                <Link to={`/edit/${p.id}`} className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>
                                    <PencilSquareIcon style={{ width: '16px' }} /> Edit
                                </Link>
                                <button onClick={() => handleDelete(p.id)} className="btn btn-danger">
                                    <TrashIcon style={{ width: '16px' }} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PersonList;