import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import prendasService from '../services/prendasService';
import categoriasService from '../services/categoriasService';
import './Dashboard.css';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [prendas, setPrendas] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        nombre: '',
        color: '',
        imagen_url: '',
        categoria_id: ''
    });
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategoria, setFilterCategoria] = useState('');
    const [selectedPrenda, setSelectedPrenda] = useState(null);
    const [error, setError] = useState('');

    // Upload image states
    const [uploadType, setUploadType] = useState('url'); // 'url' or 'file'
    const [selectedFile, setSelectedFile] = useState(null);

    const API_URL = 'http://localhost:5000';

    const resolveImageUrl = (url) => {
        if (!url) return 'https://via.placeholder.com/400?text=Sin+Imagen';
        if (url.startsWith('/uploads/')) {
            return `${API_URL}${url}`;
        }
        return url;
    };

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [prendasRes, categoriasRes] = await Promise.all([
                prendasService.getPrendas(),
                categoriasService.getCategorias()
            ]);

            setPrendas(prendasRes.data || []);
            setCategorias(categoriasRes.data || []);
        } catch (err) {
            setError('Error al cargar los datos');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            let dataToSend;

            if (uploadType === 'file' && selectedFile) {
                const formDataFile = new FormData();
                formDataFile.append('nombre', formData.nombre);
                formDataFile.append('color', formData.color);
                formDataFile.append('categoria_id', formData.categoria_id);
                formDataFile.append('imagen', selectedFile);
                dataToSend = formDataFile;
            } else {
                dataToSend = formData;
            }

            if (editingId) {
                await prendasService.updatePrenda(editingId, dataToSend);
            } else {
                await prendasService.createPrenda(dataToSend);
            }
            resetForm();
            loadData();
        } catch (err) {
            setError(err.response?.data?.error || `Error al ${editingId ? 'actualizar' : 'crear'} la prenda`);
        }
    };

    const handleEdit = (prenda) => {
        setEditingId(prenda.id);
        setFormData({
            nombre: prenda.nombre,
            color: prenda.color || '',
            imagen_url: prenda.imagen_url || '',
            categoria_id: prenda.categoria_id
        });
        setUploadType('url');
        setSelectedFile(null);
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        resetForm();
    };

    const resetForm = () => {
        setFormData({ nombre: '', color: '', imagen_url: '', categoria_id: '' });
        setSelectedFile(null);
        setUploadType('url');
        setEditingId(null);
        setShowForm(false);
    };

    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de eliminar esta prenda?')) {
            try {
                await prendasService.deletePrenda(id);
                loadData();
            } catch (err) {
                setError('Error al eliminar la prenda');
            }
        }
    };

    const filteredPrendas = prendas.filter(prenda => {
        const matchesSearch = prenda.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (prenda.color && prenda.color.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesCategory = filterCategoria === '' || prenda.categoria_id === parseInt(filterCategoria);
        return matchesSearch && matchesCategory;
    });

    if (loading) {
        return <div className="loading">Cargando...</div>;
    }

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1>Mi Armario Virtual</h1>
                <div className="user-info">
                    <span>{user?.email}</span>
                    <button onClick={logout} className="btn-secondary">Cerrar Sesión</button>
                </div>
            </header>

            <div className="dashboard-content">
                <div className="top-controls">
                    <div className="actions-bar">
                        <button
                            onClick={() => {
                                if (showForm) resetForm();
                                else setShowForm(true);
                            }}
                            className="btn-primary"
                        >
                            {showForm ? 'Cancelar' : '+ Nueva Prenda'}
                        </button>
                    </div>

                    <div className="filters-bar">
                        <input
                            type="text"
                            placeholder="Buscar por nombre o color..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                        <select
                            value={filterCategoria}
                            onChange={(e) => setFilterCategoria(e.target.value)}
                            className="filter-select"
                        >
                            <option value="">Todas las categorías</option>
                            {categorias.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {error && <div className="error-message">{error}</div>}

                {showForm && (
                    <div className="form-card">
                        <h3>{editingId ? 'Editar Prenda' : 'Agregar Nueva Prenda'}</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="nombre">Nombre *</label>
                                <input
                                    type="text"
                                    id="nombre"
                                    name="nombre"
                                    value={formData.nombre}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="Ej: Camisa blanca"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="color">Color</label>
                                <input
                                    type="text"
                                    id="color"
                                    name="color"
                                    value={formData.color}
                                    onChange={handleInputChange}
                                    placeholder="Ej: Blanco"
                                />
                            </div>

                            <div className="form-group">
                                <label>Imagen</label>
                                <div className="upload-options">
                                    <label className="radio-label">
                                        <input
                                            type="radio"
                                            value="url"
                                            checked={uploadType === 'url'}
                                            onChange={() => setUploadType('url')}
                                        /> URL
                                    </label>
                                    <label className="radio-label">
                                        <input
                                            type="radio"
                                            value="file"
                                            checked={uploadType === 'file'}
                                            onChange={() => setUploadType('file')}
                                        /> Subir Archivo
                                    </label>
                                </div>

                                {uploadType === 'url' ? (
                                    <input
                                        type="url"
                                        id="imagen_url"
                                        name="imagen_url"
                                        value={formData.imagen_url}
                                        onChange={handleInputChange}
                                        placeholder="https://..."
                                    />
                                ) : (
                                    <input
                                        type="file"
                                        id="imagen_file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        required={!editingId}
                                    />
                                )}
                            </div>

                            <div className="form-group">
                                <label htmlFor="categoria_id">Categoría *</label>
                                <select
                                    id="categoria_id"
                                    name="categoria_id"
                                    value={formData.categoria_id}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="">Selecciona una categoría</option>
                                    {categorias.map(cat => (
                                        <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-actions">
                                <button type="submit" className="btn-primary">
                                    {editingId ? 'Actualizar Prenda' : 'Guardar Prenda'}
                                </button>
                                {editingId && (
                                    <button
                                        type="button"
                                        onClick={handleCancelEdit}
                                        className="btn-secondary"
                                    >
                                        Cancelar
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                )}

                <div className="prendas-grid">
                    {filteredPrendas.length === 0 ? (
                        <p className="empty-state">No se encontraron prendas con estos filtros.</p>
                    ) : (
                        filteredPrendas.map(prenda => (
                            <div key={prenda.id} className="prenda-card">
                                <div className="prenda-image" onClick={() => setSelectedPrenda(prenda)}>
                                    <img src={resolveImageUrl(prenda.imagen_url)} alt={prenda.nombre} />
                                </div>
                                <div className="prenda-info">
                                    <h3>{prenda.nombre}</h3>
                                    {prenda.color && <p className="prenda-color">Color: {prenda.color}</p>}
                                    <p className="prenda-categoria">{prenda.categoria_nombre}</p>
                                </div>
                                <div className="card-actions">
                                    <button
                                        onClick={() => setSelectedPrenda(prenda)}
                                        className="btn-view"
                                    >
                                        Ver
                                    </button>
                                    <button
                                        onClick={() => handleEdit(prenda)}
                                        className="btn-edit"
                                    >
                                        Editar
                                    </button>
                                    <button
                                        onClick={() => handleDelete(prenda.id)}
                                        className="btn-delete"
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Modal de Detalle */}
                {selectedPrenda && (
                    <div className="modal-overlay" onClick={() => setSelectedPrenda(null)}>
                        <div className="modal-content" onClick={e => e.stopPropagation()}>
                            <button className="modal-close" onClick={() => setSelectedPrenda(null)}>&times;</button>
                            <div className="modal-body">
                                <div className="modal-image">
                                    <img src={resolveImageUrl(selectedPrenda.imagen_url)} alt={selectedPrenda.nombre} />
                                </div>
                                <div className="modal-info">
                                    <h2>{selectedPrenda.nombre}</h2>
                                    <p className="detail-item"><strong>Categoría:</strong> {selectedPrenda.categoria_nombre}</p>
                                    {selectedPrenda.color && <p className="detail-item"><strong>Color:</strong> {selectedPrenda.color}</p>}
                                    <div className="modal-actions">
                                        <button onClick={() => { handleEdit(selectedPrenda); setSelectedPrenda(null); }} className="btn-edit">Editar</button>
                                        <button onClick={() => { handleDelete(selectedPrenda.id); setSelectedPrenda(null); }} className="btn-delete">Eliminar</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
