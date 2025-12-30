import axios from 'axios';

// ✅ CONFIGURATION CORRECTE POUR VOTRE DOSSIER "Backend"
// L'URL est composée de : http://localhost:8080 + /NomDuDossier + /rest
const API_BASE_URL = "http://localhost:8080/Backend/rest";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const PersonService = {
    // Récupérer toutes les personnes
    getAll: async () => {
        const response = await api.get('/persons');
        return response.data;
    },

    // Récupérer une personne par ID
    getById: async (id) => {
        const response = await api.get(`/persons/${id}`);
        return response.data;
    },

    // Rechercher par nom (Le backend attend le paramètre "name")
    search: async (query) => {
        const response = await api.get(`/persons/search`, {
            params: { name: query }
        });
        return response.data;
    },

    // Créer une personne
    create: async (person) => {
        const response = await api.post('/persons', person);
        return response.data;
    },

    // Mettre à jour (Le backend JAX-RS a besoin de l'ID DANS l'objet JSON)
    update: async (id, person) => {
        const personWithId = { ...person, id: parseInt(id, 10) };
        const response = await api.put('/persons', personWithId);
        return response.data;
    },

    // Supprimer une personne
    delete: async (id) => {
        await api.delete(`/persons/${id}`);
    }
};

export default api;