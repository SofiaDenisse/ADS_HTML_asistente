import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import EditorMonaco from '@monaco-editor/react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Editor = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [usuario, setUsuario] = useState(location.state?.usuario || "Guest");

  // --- ESTADOS GLOBALES ---
  const [currentProject, setCurrentProject] = useState(null); 
  const [files, setFiles] = useState([]);                     
  const [activeFile, setActiveFile] = useState(null);         
  const [code, setCode] = useState('');                       
  const [srcDoc, setSrcDoc] = useState('');                   
  const [mostrarPreview, setMostrarPreview] = useState(false);
  const [sidebarPreview, setSidebarPreview] = useState({ show: false, x: 0, y: 0, url: '', type: '' });

  // --- ESTADOS DE PERSONALIZACIÓN (SIMPLIFICADOS) ---
  const [fontSize, setFontSize] = useState(14);
  // Nota: Usamos nombres de fuente que el navegador seguro entiende
  const [fontFamily, setFontFamily] = useState('Consolas'); 

  // --- REFERENCIAS ---
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => { window.currentProjectFiles = files; }, [files]);

  // ==========================================
  //  CONFIGURACIÓN DEL EDITOR MONACO
  // ==========================================
  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor; 

    // SNIPPETS
    monaco.languages.registerCompletionItemProvider('html', {
      provideCompletionItems: (model, position) => {
        const suggestions = [
          { label: 'html5', insertText: '<!DOCTYPE html>\n<html>\n<head>\n\t<title>$0</title>\n</head>\n<body>\n\n</body>\n</html>', kind: monaco.languages.CompletionItemKind.Snippet, insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet },
          { label: 'div', insertText: '<div>$0</div>', kind: monaco.languages.CompletionItemKind.Snippet, insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet },
          { label: 'h1', insertText: '<h1>$0</h1>', kind: monaco.languages.CompletionItemKind.Snippet, insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet },
          { label: 'p', insertText: '<p>$0</p>', kind: monaco.languages.CompletionItemKind.Snippet, insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet },
          { label: 'img', insertText: '<img src="$0" alt="" width="200" />', kind: monaco.languages.CompletionItemKind.Snippet, insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet },
          { label: 'audio', insertText: '<audio controls>\n\t<source src="$0" type="audio/mpeg">\n</audio>', kind: monaco.languages.CompletionItemKind.Snippet, insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet },
          { label: 'video', insertText: '<video width="320" height="240" controls>\n\t<source src="$0" type="video/mp4">\n</video>', kind: monaco.languages.CompletionItemKind.Snippet, insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet },
          { label: 'style', insertText: '<style>\n\t$0\n</style>', kind: monaco.languages.CompletionItemKind.Snippet, insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet },
          { label: 'script', insertText: '<script>\n\t$0\n</script>', kind: monaco.languages.CompletionItemKind.Snippet, insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet },
          { label: 'button', insertText: '<button>$0</button>', kind: monaco.languages.CompletionItemKind.Snippet, insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet }
        ];
        return { suggestions };
      }
    });

    // HOVER PROVIDER
    monaco.languages.registerHoverProvider('html', {
        provideHover: (model, position) => {
            const lineContent = model.getLineContent(position.lineNumber);
            const match = lineContent.match(/src=["']([^"']+)["']/);
            if (match) {
                const fileName = match[1];
                const currentFiles = window.currentProjectFiles || [];
                const foundFile = currentFiles.find(f => f.nombre === fileName);
                if (foundFile && foundFile.contenido) {
                    if (foundFile.contenido.startsWith('data:image')) return { contents: [{ value: '**Vista Previa:**' }, { value: `![${fileName}](${foundFile.contenido})` }] };
                    if (foundFile.contenido.startsWith('data:audio')) return { contents: [{ value: '**Archivo de Audio:**' }, { value: `🎵 ${fileName}` }] };
                    if (foundFile.contenido.startsWith('data:video')) return { contents: [{ value: '**Archivo de Video:**' }, { value: `🎬 ${fileName}` }] };
                }
            }
            return null;
        }
    });
  };

  const handleFormat = () => { if (editorRef.current) editorRef.current.getAction('editor.action.formatDocument').run(); };
  const getLanguageFromExtension = (f) => { if(!f) return 'html'; if(f.endsWith('.css')) return 'css'; if(f.endsWith('.js')) return 'javascript'; return 'html'; };

  // ==========================================
  //  PERFIL
  // ==========================================
  const handleLogout = () => { navigate('/'); };
  const handleEditProfile = async () => {
    const { value: formValues } = await Swal.fire({
      title: 'Editar Perfil',
      html:
        '<div class="text-start mb-2"><label class="small text-muted fw-bold">Usuario</label><input id="swal-user" class="swal2-input mt-1 w-100" value="' + usuario + '"></div>' +
        '<div class="text-start mb-2"><label class="small text-muted fw-bold">Contraseña Actual</label><input id="swal-pass-old" type="password" class="swal2-input mt-1 w-100" placeholder="Requerido"></div>' +
        '<div class="text-start"><label class="small text-muted fw-bold">Nueva Contraseña</label><input id="swal-pass-new" type="password" class="swal2-input mt-1 w-100" placeholder="Opcional"></div>',
      focusConfirm: false, showCancelButton: true, confirmButtonText: 'Actualizar', background: '#1e1e1e', color: '#fff',
      preConfirm: () => {
        return {
          newUser: document.getElementById('swal-user').value,
          oldPass: document.getElementById('swal-pass-old').value,
          newPass: document.getElementById('swal-pass-new').value
        }
      }
    });
    if (formValues) {
        if (!formValues.newUser || !formValues.oldPass) { Swal.fire('Error', 'Faltan datos.', 'error'); return; }
        const params = new URLSearchParams();
        params.append('usuario_actual', usuario); params.append('new_user', formValues.newUser);
        params.append('old_pass', formValues.oldPass); params.append('new_pass', formValues.newPass);
        try {
            const res = await fetch('http://localhost:8080/HTML_asistente/UpdateProfileServlet', { method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'}, body: params });
            const data = await res.json();
            if (data.status === 'success') { setUsuario(formValues.newUser); Swal.fire({ icon: 'success', title: 'Actualizado', timer: 1500, background: '#1e1e1e', color: '#fff' }); } 
            else { Swal.fire('Error', data.message, 'error'); }
        } catch (e) { Swal.fire('Error', 'Error de conexión', 'error'); }
    }
  };

  // ==========================================
  //  PROYECTOS
  // ==========================================
  const handleCreateNew = async () => {
    const { value: nombre } = await Swal.fire({ title: 'Nuevo Proyecto', input: 'text', showCancelButton: true, background: '#1e1e1e', color: '#fff' });
    if (nombre) {
      const params = new URLSearchParams(); params.append('usuario', usuario); params.append('nombre_proyecto', nombre);
      try {
        const res = await fetch('http://localhost:8080/HTML_asistente/CreateProjectServlet', { method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'}, body: params });
        const data = await res.json();
        if (data.status === 'success') await loadProjectFiles(data.id_proyecto, nombre);
        else Swal.fire({icon: 'error', title: 'No se pudo crear', text: data.message || 'El proyecto ya existe.', background: '#1e1e1e', color: '#fff'});
      } catch (e) { Swal.fire({icon: 'error', title: 'Error', text: 'Sin conexión', background: '#1e1e1e', color: '#fff'}); }
    }
  };

  const handleOpenProject = async () => {
    const params = new URLSearchParams(); params.append('usuario', usuario);
    const res = await fetch('http://localhost:8080/HTML_asistente/LoadProjectsServlet', { method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'}, body: params });
    const p = await res.json();
    if (p.length === 0) { Swal.fire('Info', 'Sin proyectos', 'info'); return; }
    const opt = {}; p.forEach(x => opt[x.id] = x.nombre);
    const { value: id } = await Swal.fire({ title: 'Abrir', input: 'select', inputOptions: opt, showCancelButton: true, background: '#1e1e1e', color: '#fff' });
    if (id) await loadProjectFiles(id, p.find(x => x.id == id).nombre);
  };

  const handleDeleteProject = async () => {
    const params = new URLSearchParams(); params.append('usuario', usuario);
    const res = await fetch('http://localhost:8080/HTML_asistente/LoadProjectsServlet', { method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'}, body: params });
    const p = await res.json();
    if (p.length === 0) { Swal.fire('Info', 'Nada que borrar', 'info'); return; }
    const opt = {}; p.forEach(x => opt[x.id] = x.nombre);
    const { value: id } = await Swal.fire({ title: 'BORRAR', input: 'select', inputOptions: opt, showCancelButton: true, background: '#1e1e1e', color: '#fff' });
    if (id) {
        const conf = await Swal.fire({ title: '¿Seguro?', icon: 'warning', showCancelButton: true, confirmButtonColor: '#d33', background: '#1e1e1e', color: '#fff' });
        if(conf.isConfirmed) {
            const pDel = new URLSearchParams(); pDel.append('type', 'project'); pDel.append('id', id);
            await fetch('http://localhost:8080/HTML_asistente/DeleteServlet', { method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'}, body: pDel });
            Swal.fire('Borrado', 'Proyecto eliminado', 'success');
        }
    }
  };

  const loadProjectFiles = async (id, nom) => {
    const params = new URLSearchParams(); params.append('id_proyecto', id);
    const res = await fetch('http://localhost:8080/HTML_asistente/GetFilesServlet', { method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'}, body: params });
    const l = await res.json();
    setCurrentProject({ id, name: nom }); setFiles(l);
    const first = l.find(f => !f.contenido.startsWith('data:'));
    if (first) { setActiveFile(first); setCode(first.contenido); } 
    else if (l.length > 0 && !l[0].contenido.startsWith('data:')) { setActiveFile(l[0]); setCode(l[0].contenido); } 
    else { setActiveFile(null); setCode(''); }
    setMostrarPreview(false);
  };

  // ==========================================
  //  ARCHIVOS & MULTIMEDIA
  // ==========================================
  const handleUploadClick = () => { fileInputRef.current.click(); };
  
  const handleFileChange = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    const validTypes = ['image/', 'audio/', 'video/'];
    if (!validTypes.some(type => file.type.startsWith(type))) { Swal.fire('Error', 'Solo Imagen, Audio o Video.', 'error'); return; }
    const formData = new FormData(); formData.append('file', file); formData.append('id_proyecto', currentProject.id);
    Swal.fire({title:'Subiendo...', didOpen:()=>Swal.showLoading()});
    const res = await fetch('http://localhost:8080/HTML_asistente/UploadFileServlet', { method: 'POST', body: formData });
    const d = await res.json();
    if (d.status === 'success') { await loadProjectFiles(currentProject.id, currentProject.name); Swal.fire({ icon: 'success', title: 'Subido', timer: 1000, showConfirmButton: false, background: '#1e1e1e', color: '#fff' }); }
    else { Swal.fire('Error', d.message, 'error'); }
    e.target.value = '';
  };

  const handleNewFile = async () => {
    const { value: n } = await Swal.fire({ title: 'Nombre Archivo', input: 'text', showCancelButton: true, background: '#1e1e1e', color: '#fff' });
    if (n) {
        const p = new URLSearchParams(); p.append('id_proyecto', currentProject.id); p.append('nombre_archivo', n); p.append('contenido', ''); p.append('accion', 'create');
        const res = await fetch('http://localhost:8080/HTML_asistente/SaveFileServlet', { method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'}, body: p });
        const d = await res.json();
        if (d.status === 'success') await loadProjectFiles(currentProject.id, currentProject.name);
        else Swal.fire('Error', d.message, 'error');
    }
  };

  const handleDeleteFile = async (e, id, nom) => {
    e.stopPropagation();
    const r = await Swal.fire({ title: '¿Borrar?', text: nom, showCancelButton: true, confirmButtonColor: '#d33', background: '#1e1e1e', color: '#fff' });
    if (r.isConfirmed) {
        const p = new URLSearchParams(); p.append('type', 'file'); p.append('id', id);
        const res = await fetch('http://localhost:8080/HTML_asistente/DeleteServlet', { method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'}, body: p });
        const d = await res.json();
        if (d.status === 'success') { if(activeFile?.id===id){setCode(''); setActiveFile(null);} await loadProjectFiles(currentProject.id, currentProject.name); }
    }
  };

  const handleSwitchFile = (n) => {
    if (activeFile && activeFile.id === n.id) return;
    const upd = files.map(f => { if (activeFile && f.id === activeFile.id) return { ...f, contenido: code }; return f; });
    setFiles(upd); setActiveFile(n);
    const mem = upd.find(f => f.id === n.id); setCode(mem ? mem.contenido : n.contenido); setMostrarPreview(false);
  };

  const handleMouseEnterFile = (e, file) => {
    if (!file.contenido) return;
    let type = '';
    if (file.contenido.startsWith('data:image')) type = 'image';
    else if (file.contenido.startsWith('data:audio')) type = 'audio';
    else if (file.contenido.startsWith('data:video')) type = 'video';
    
    if (type) {
        const rect = e.target.getBoundingClientRect();
        setSidebarPreview({ show: true, x: rect.right + 10, y: rect.top, url: file.contenido, type: type });
    }
  };

  const handleMouseLeaveFile = () => { setSidebarPreview({ ...sidebarPreview, show: false }); };


  // ==========================================
  //  ACCIONES DEL EDITOR
  // ==========================================
  const handleSave = async () => {
    if (!currentProject || !activeFile) return;
    const p = new URLSearchParams(); p.append('id_proyecto', currentProject.id); p.append('nombre_archivo', activeFile.nombre); p.append('contenido', code); p.append('accion', 'save');
    await fetch('http://localhost:8080/HTML_asistente/SaveFileServlet', { method: 'POST', headers: {'Content-Type': 'application/x-www-form-urlencoded'}, body: p });
    setFiles(files.map(f => f.id === activeFile.id ? { ...f, contenido: code } : f));
    Swal.fire({ icon: 'success', title: 'Guardado', timer: 1000, showConfirmButton: false, background: '#1e1e1e', color: '#fff' });
  };

  const handleRun = () => {
    let final = code;
    const mediaFiles = files.filter(f => f.contenido && f.contenido.startsWith('data:'));
    mediaFiles.forEach(media => { final = final.split(media.nombre).join(media.contenido); });
    setSrcDoc(final); setMostrarPreview(true);
  };
  
  const handleStop = () => { setMostrarPreview(false); setSrcDoc(''); };
  const handleBackToDashboard = () => { setCurrentProject(null); setFiles([]); setCode(''); };


  // ==========================================
  //  RENDERIZADO
  // ==========================================

  if (!currentProject) {
    return (
      <div className="d-flex flex-column vh-100" style={{ background: 'linear-gradient(135deg, #1c3b70, #5e2d79)', color: 'white' }}>
        <NavbarUser usuario={usuario} handleLogout={handleLogout} handleEditProfile={handleEditProfile} />
        <div className="flex-grow-1 d-flex align-items-center justify-content-center">
          <div className="text-center p-5 rounded-4 shadow-lg" style={{ backgroundColor: 'rgba(30, 30, 30, 0.95)', maxWidth: '600px', width: '100%' }}>
             <img src="https://cdn-icons-png.flaticon.com/512/5968/5968267.png" alt="HTML" width="80" className="mb-4"/>
             <h2 className="fw-bold mb-4">Bienvenido, {usuario}</h2>
             <div className="d-grid gap-3">
               <button onClick={handleCreateNew} className="btn btn-primary py-3 fw-bold fs-5 shadow">📄 CREATE NEW PROJECT</button>
               <button onClick={handleOpenProject} className="btn btn-outline-light py-3 fw-bold fs-5">📂 OPEN PROJECT</button>
               <button onClick={handleDeleteProject} className="btn btn-outline-danger py-2 fw-bold mt-2">🗑️ DELETE PROJECT</button>
             </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column vh-100" style={{ background: '#1e1e1e', fontFamily: 'Segoe UI, sans-serif' }}>
      
      <input type="file" ref={fileInputRef} style={{display:'none'}} onChange={handleFileChange} accept="image/*, audio/*, video/*" />
      
      {sidebarPreview.show && (
          <div style={{ position: 'fixed', left: sidebarPreview.x, top: sidebarPreview.y, zIndex: 9999, backgroundColor: '#fff', padding: '5px', border: '1px solid #ccc', borderRadius: '5px', pointerEvents: 'none', boxShadow: '0 4px 10px rgba(0,0,0,0.5)' }}>
              {sidebarPreview.type === 'image' && <img src={sidebarPreview.url} alt="preview" style={{maxWidth: '150px', maxHeight: '150px'}} />}
              {sidebarPreview.type === 'video' && <video src={sidebarPreview.url} autoPlay muted loop style={{maxWidth: '150px', maxHeight: '150px'}} />}
              {sidebarPreview.type === 'audio' && (<div className="d-flex align-items-center p-2 text-dark"><span style={{fontSize:'1.5rem'}}>🎵</span><span className="ms-2 small fw-bold">Audio</span></div>)}
          </div>
      )}

      {/* NAVBAR */}
      <nav className="navbar navbar-dark px-3 py-1" style={{ backgroundColor: '#2d2d2d', borderBottom: '1px solid #333' }}>
        <div className="d-flex align-items-center">
            <button onClick={handleBackToDashboard} className="btn btn-sm btn-outline-secondary me-3 text-light">⬅ Inicio</button>
            <span className="text-light small me-3">Proyecto: <strong>{currentProject.name}</strong></span>
            {activeFile && <span className="badge bg-primary">{activeFile.nombre}</span>}
        </div>
        <div className="dropdown">
            <button className="btn btn-link text-light text-decoration-none dropdown-toggle fw-bold" type="button" data-bs-toggle="dropdown">👤 {usuario}</button>
            <ul className="dropdown-menu dropdown-menu-dark dropdown-menu-end shadow">
                <li><button className="dropdown-item" onClick={handleEditProfile}>✏️ Editar Perfil</button></li>
                <li><hr className="dropdown-divider"/></li>
                <li><button className="dropdown-item text-danger fw-bold" onClick={handleLogout}>🚪 Cerrar Sesión</button></li>
            </ul>
        </div>
      </nav>

      <div className="flex-grow-1 d-flex overflow-hidden">
        {/* SIDEBAR */}
        <div className="d-flex flex-column text-secondary" style={{ width: '220px', backgroundColor: '#252526', borderRight: '1px solid #333' }}>
          <div className="p-2 fw-bold text-light small text-uppercase d-flex justify-content-between align-items-center border-bottom border-dark">
             <span>EXPLORER</span>
             <div>
                <button onClick={handleUploadClick} className="btn btn-sm btn-link text-warning p-0 me-2" title="Multimedia">📂</button>
                <button onClick={handleNewFile} className="btn btn-sm btn-link text-light p-0" title="Nuevo Archivo">➕</button>
             </div>
          </div>
          <div className="ps-0 mt-2">
             <div className="px-3 py-1 text-white-50 fw-bold small mb-1">📂 {currentProject.name}</div>
             <ul className="list-unstyled mb-0" style={{ fontFamily: 'Consolas, monospace', fontSize: '0.9rem' }}>
                {files.map(file => {
                    const isActive = activeFile && activeFile.id === file.id;
                    let fileType = 'code', icon = '<>';
                    if (file.contenido && file.contenido.startsWith('data:image')) { fileType = 'image'; icon = '🖼️'; }
                    else if (file.contenido && file.contenido.startsWith('data:audio')) { fileType = 'audio'; icon = '🎵'; }
                    else if (file.contenido && file.contenido.startsWith('data:video')) { fileType = 'video'; icon = '🎬'; }
                    else if (file.nombre.endsWith('.css')) icon = '#'; else if (file.nombre.endsWith('.js')) icon = 'JS';

                    return (
                        <li key={file.id} 
                            onClick={() => fileType === 'code' && handleSwitchFile(file)}
                            onMouseEnter={(e) => handleMouseEnterFile(e, file)}
                            onMouseLeave={handleMouseLeaveFile}
                            className={`px-3 py-2 cursor-pointer d-flex justify-content-between align-items-center border-bottom border-dark ${isActive ? 'bg-primary text-white fw-bold' : 'text-secondary hover-effect'}`}
                            style={{ cursor: fileType === 'code' ? 'pointer' : 'default' }}
                        >
                            <div className="d-flex align-items-center overflow-hidden">
                                <span className={`me-2 fw-bold ${isActive?'text-white':'text-info'}`}>{icon}</span>
                                <span className="text-truncate">{file.nombre}</span>
                            </div>
                            <button onClick={(e) => handleDeleteFile(e, file.id, file.nombre)} className="btn btn-link p-0 text-danger opacity-75">×</button>
                        </li>
                    );
                })}
             </ul>
          </div>
        </div>

        {/* EDITOR */}
        <div className="flex-grow-1 d-flex flex-column">
          <div className="d-flex align-items-center p-1 ps-3 bg-dark border-bottom border-secondary">
            <button onClick={handleSave} className="btn btn-primary btn-sm me-2 px-3">💾 SAVE</button>
            <button onClick={handleFormat} className="btn btn-warning btn-sm me-2 px-3 text-dark fw-bold">🧹 FORMAT</button>
            
            {/* SELECTORES DE FUENTE Y TAMAÑO */}
            <div className="border-start border-secondary mx-2" style={{height:'20px'}}></div>
            <select className="form-select form-select-sm bg-secondary text-light border-0 me-2" style={{width:'120px'}} value={fontFamily} onChange={(e)=>setFontFamily(e.target.value)}>
                <option value="Consolas">Consolas</option>
                <option value="Courier New">Courier New</option>
                <option value="Verdana">Verdana</option>
                <option value="Arial">Arial</option>
                <option value="Times New Roman">Times New Roman</option>
            </select>
            <select className="form-select form-select-sm bg-secondary text-light border-0 me-2" style={{width:'70px'}} value={fontSize} onChange={(e)=>setFontSize(parseInt(e.target.value))}>
                <option value={12}>12px</option>
                <option value={14}>14px</option>
                <option value={16}>16px</option>
                <option value={18}>18px</option>
                <option value={20}>20px</option>
                <option value={24}>24px</option>
            </select>
            <div className="border-start border-secondary mx-2" style={{height:'20px'}}></div>

            <button onClick={handleRun} className="btn btn-success btn-sm me-2 px-3">▶ RUN</button>
            <button onClick={handleStop} className="btn btn-danger btn-sm px-3">⏹ STOP</button>
          </div>

          <div className="flex-grow-1 d-flex position-relative">
            <div className="d-flex border-end border-secondary" style={{ width: mostrarPreview ? '50%' : '100%' }}>
               <EditorMonaco
                  // ✨ KEY MÁGICA: Obliga a React a recrear el componente si cambia la configuración
                  key={`${fontFamily}-${fontSize}`}
                  height="100%"
                  defaultLanguage="html"
                  language={getLanguageFromExtension(activeFile?.nombre)}
                  theme="vs-dark"
                  value={code}
                  onChange={(value) => setCode(value)}
                  onMount={handleEditorDidMount}
                  options={{
                    minimap: { enabled: false },
                    fontSize: fontSize,
                    fontFamily: fontFamily,
                    automaticLayout: true,
                    formatOnType: true,   
                    formatOnPaste: true, 
                    autoClosingTags: true,
                    suggestOnTriggerCharacters: true
                  }}
               />
            </div>
            {mostrarPreview && (<div className="w-50 bg-white"><iframe srcDoc={srcDoc} title="output" sandbox="allow-scripts" frameBorder="0" width="100%" height="100%" /></div>)}
          </div>
        </div>
      </div>
    </div>
  );
};

const NavbarUser = ({ usuario, handleLogout, handleEditProfile }) => (
    <nav className="navbar navbar-dark px-3 d-flex justify-content-between" style={{ backgroundColor: 'rgba(0,0,0,0.2)' }}>
        <span className="navbar-brand fw-bold">Super CODE IDE</span>
        <div className="dropdown">
            <button className="btn btn-link text-light text-decoration-none dropdown-toggle fw-bold" type="button" data-bs-toggle="dropdown">👤 {usuario}</button>
            <ul className="dropdown-menu dropdown-menu-dark dropdown-menu-end shadow">
               <li><button className="dropdown-item" onClick={handleEditProfile}>✏️ Editar Perfil</button></li>
               <li><hr className="dropdown-divider"/></li>
               <li><button className="dropdown-item text-danger fw-bold" onClick={handleLogout}>🚪 Cerrar Sesión</button></li>
            </ul>
        </div>
    </nav>
);

export default Editor;