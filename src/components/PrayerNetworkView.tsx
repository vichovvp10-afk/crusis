import React, { useState, useEffect } from 'react';
import { 
  auth, 
  googleProvider, 
  signInWithPopup, 
  signInAnonymously, 
  signOut, 
  onAuthStateChanged, 
  User,
  db,
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  arrayUnion,
  arrayRemove,
  increment
} from '../lib/firebase';
import { analyzeIntentionText, shouldHideIntention } from '../lib/moderation';
import { PrayerIntention, UserProfile, Friendship } from '../types';
import { 
  Users, 
  Flame, 
  Plus, 
  Share2, 
  Check, 
  UserPlus, 
  Heart, 
  ShieldAlert, 
  LogIn, 
  LogOut, 
  Search, 
  UserCheck, 
  Clock, 
  AlertTriangle,
  Sparkles,
  Lock
} from 'lucide-react';

export const PrayerNetworkView: React.FC = () => {
  // Auth state
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);

  // Firestore Intentions & Friends state
  const [intentions, setIntentions] = useState<PrayerIntention[]>([]);
  const [friendships, setFriendships] = useState<Friendship[]>([]);
  const [searchUserQuery, setSearchUserQuery] = useState<string>('');
  const [searchedUsers, setSearchedUsers] = useState<UserProfile[]>([]);
  const [isSearchingUsers, setIsSearchingUsers] = useState<boolean>(false);

  // New Intention Form State
  const [showNewIntentionModal, setShowNewIntentionModal] = useState<boolean>(false);
  const [authorName, setAuthorName] = useState<string>('');
  const [intentionText, setIntentionText] = useState<string>('');
  const [category, setCategory] = useState<PrayerIntention['category']>('Salud');
  const [moderationWarning, setModerationWarning] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Share link state
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Audio chime
  const playBellChime = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
      osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 1.2);
      
      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.2);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 1.2);
    } catch (e) {
      console.log('Audio playback');
    }
  };

  // 1. Listen to Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      setIsAuthLoading(false);

      if (user) {
        // Save/fetch user profile in Firestore
        const userRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(userRef);

        if (!docSnap.exists()) {
          const profile: UserProfile = {
            uid: user.uid,
            displayName: user.displayName || 'Devoto Crucis',
            email: user.email || 'devoto@crucis.app',
            photoURL: user.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
            createdAt: serverTimestamp()
          };
          await setDoc(userRef, profile);
          setUserProfile(profile);
        } else {
          setUserProfile(docSnap.data() as UserProfile);
        }
      } else {
        setUserProfile(null);
      }
    });

    return () => unsubscribe();
  }, []);

  // 2. Real-time Firestore Listener for Intentions Wall
  useEffect(() => {
    const intentionsRef = collection(db, 'intentions');
    const q = query(intentionsRef, orderBy('createdAt', 'desc'), limit(50));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items: PrayerIntention[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        // Moderation filter: filter out flagged or heavily reported
        if (!shouldHideIntention(data.moderationStatus, data.flaggedCount || 0)) {
          items.push({
            id: docSnap.id,
            authorUid: data.authorUid || '',
            authorName: data.authorName || 'Fiel Devoto',
            authorAvatar: data.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
            intentionText: data.intentionText || '',
            category: data.category || 'Salud',
            candlesLitCount: data.candlesLitCount || 0,
            litByUids: data.litByUids || [],
            moderationStatus: data.moderationStatus || 'approved',
            flaggedCount: data.flaggedCount || 0,
            flaggedByUids: data.flaggedByUids || [],
            createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toLocaleDateString('es-ES', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' }) : 'Hace un momento',
            userHasLitCandle: currentUser ? (data.litByUids || []).includes(currentUser.uid) : false
          });
        }
      });
      setIntentions(items);
    }, (error) => {
      console.error("Error fetching intentions:", error);
    });

    return () => unsubscribe();
  }, [currentUser]);

  // 3. Real-time Firestore Listener for Friendships
  useEffect(() => {
    if (!currentUser) {
      setFriendships([]);
      return;
    }

    const friendshipsRef = collection(db, 'friendships');
    const q1 = query(friendshipsRef, where('user1Uid', '==', currentUser.uid));
    const q2 = query(friendshipsRef, where('user2Uid', '==', currentUser.uid));

    const unsub1 = onSnapshot(q1, (snap1) => {
      const list1: Friendship[] = [];
      snap1.forEach(d => list1.push({ id: d.id, ...d.data() } as Friendship));
      setFriendships(prev => {
        const combined = [...list1, ...prev.filter(f => f.user2Uid === currentUser.uid)];
        const unique = Array.from(new Map(combined.map(item => [item.id, item])).values());
        return unique;
      });
    });

    const unsub2 = onSnapshot(q2, (snap2) => {
      const list2: Friendship[] = [];
      snap2.forEach(d => list2.push({ id: d.id, ...d.data() } as Friendship));
      setFriendships(prev => {
        const combined = [...prev.filter(f => f.user1Uid === currentUser.uid), ...list2];
        const unique = Array.from(new Map(combined.map(item => [item.id, item])).values());
        return unique;
      });
    });

    return () => {
      unsub1();
      unsub2();
    };
  }, [currentUser]);

  // Handlers for Auth
  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error('Google Sign-In failed:', err);
    }
  };

  const handleAnonymousLogin = async () => {
    try {
      await signInAnonymously(auth);
    } catch (err) {
      console.error('Anonymous Sign-In failed:', err);
    }
  };

  const handleSignOut = () => {
    signOut(auth);
  };

  // Light or extinguish candle in Firestore
  const handleToggleCandle = async (intention: PrayerIntention) => {
    if (!currentUser) {
      alert("Por favor inicie sesión o entre como devoto para encender una vela en la red.");
      return;
    }

    playBellChime();
    const intentionRef = doc(db, 'intentions', intention.id);
    const hasLit = intention.litByUids.includes(currentUser.uid);

    try {
      if (hasLit) {
        await updateDoc(intentionRef, {
          candlesLitCount: increment(-1),
          litByUids: arrayRemove(currentUser.uid)
        });
      } else {
        await updateDoc(intentionRef, {
          candlesLitCount: increment(1),
          litByUids: arrayUnion(currentUser.uid)
        });
      }
    } catch (e) {
      console.error("Error updating candle:", e);
    }
  };

  // Community Flagging / Moderation
  const handleReportIntention = async (intention: PrayerIntention) => {
    if (!currentUser) return;
    if (intention.flaggedByUids?.includes(currentUser.uid)) {
      alert("Ya has enviado un reporte para esta publicación.");
      return;
    }

    if (window.confirm("¿Deseas reportar esta intención por contenido inapropiado o ajeno a la fe?")) {
      const intentionRef = doc(db, 'intentions', intention.id);
      await updateDoc(intentionRef, {
        flaggedCount: increment(1),
        flaggedByUids: arrayUnion(currentUser.uid)
      });
      alert("Gracias. El contenido ha sido notificado para moderación comunitaria.");
    }
  };

  // Handle New Intention Submission with Moderation Check
  const handleCreateIntention = async (e: React.FormEvent) => {
    e.preventDefault();
    setModerationWarning(null);

    if (!currentUser) {
      setModerationWarning("Debes iniciar sesión para publicar en la red.");
      return;
    }

    // Run Automated Moderation Algorithm
    const modResult = analyzeIntentionText(intentionText);
    if (!modResult.isApproved) {
      setModerationWarning(`⚠️ Algoritmo de Moderación: ${modResult.reason}`);
      return;
    }

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'intentions'), {
        authorUid: currentUser.uid,
        authorName: authorName.trim() || userProfile?.displayName || currentUser.displayName || 'Devoto Crucis',
        authorAvatar: currentUser.photoURL || userProfile?.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        intentionText: intentionText.trim(),
        category: category,
        candlesLitCount: 1,
        litByUids: [currentUser.uid],
        moderationStatus: modResult.status,
        flaggedCount: 0,
        flaggedByUids: [],
        createdAt: serverTimestamp()
      });

      setIntentionText('');
      setAuthorName('');
      setShowNewIntentionModal(false);
      setIsSubmitting(false);
    } catch (err) {
      console.error("Error saving intention:", err);
      setModerationWarning("Ocurrió un error al guardar en la base de datos.");
      setIsSubmitting(false);
    }
  };

  // Search Users for Friends
  const handleSearchUsers = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchUserQuery.trim()) return;

    setIsSearchingUsers(true);
    try {
      const usersRef = collection(db, 'users');
      const q = query(usersRef, limit(10));
      const snap = await getDocs(q);
      const results: UserProfile[] = [];
      snap.forEach(d => {
        const data = d.data() as UserProfile;
        if (data.uid !== currentUser?.uid && 
           (data.displayName?.toLowerCase().includes(searchUserQuery.toLowerCase()) || 
            data.email?.toLowerCase().includes(searchUserQuery.toLowerCase()))) {
          results.push(data);
        }
      });
      setSearchedUsers(results);
    } catch (err) {
      console.error("Error searching users:", err);
    }
    setIsSearchingUsers(false);
  };

  // Send Friend Request
  const handleSendFriendRequest = async (targetUser: UserProfile) => {
    if (!currentUser || !userProfile) return;

    const friendshipId = [currentUser.uid, targetUser.uid].sort().join('_');
    const friendshipRef = doc(db, 'friendships', friendshipId);

    await setDoc(friendshipRef, {
      user1Uid: currentUser.uid,
      user2Uid: targetUser.uid,
      user1Name: userProfile.displayName || 'Devoto',
      user2Name: targetUser.displayName || 'Devoto',
      user1Avatar: userProfile.photoURL || '',
      user2Avatar: targetUser.photoURL || '',
      status: 'pending',
      requestedBy: currentUser.uid,
      createdAt: serverTimestamp()
    });

    alert(`Solicitud de amistad enviada a ${targetUser.displayName}`);
  };

  // Accept Friend Request
  const handleAcceptFriendRequest = async (friendship: Friendship) => {
    const friendshipRef = doc(db, 'friendships', friendship.id);
    await updateDoc(friendshipRef, { status: 'accepted' });
  };

  const copyShareInviteLink = () => {
    navigator.clipboard.writeText('https://crucis.app/invite?u=' + (currentUser?.uid || 'devoto'));
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 bg-white border border-[#E5E0D8] px-3.5 py-1 rounded-full text-[10px] font-bold text-[#D4AF37] uppercase tracking-[0.2em] shadow-2xs">
          <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Red de Oración Comunitaria & Base de Datos Firestore</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C241E]">
          Muro de Intenciones con Moderación Automática y Cuentas
        </h2>
        <p className="text-xs sm:text-sm text-[#6B5E4C] max-w-2xl mx-auto leading-relaxed">
          Sincronizado en tiempo real con la nube. Inicia sesión, añade amigos a tu red de oración, enciende velas y publica tus peticiones de manera segura con nuestro filtro inteligente de contenidos.
        </p>
      </div>

      {/* Account Login Bar */}
      <div className="bg-white border border-[#E5E0D8] rounded-3xl p-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        {currentUser ? (
          <div className="flex items-center gap-3.5">
            <img 
              src={currentUser.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'} 
              alt={currentUser.displayName || 'Devoto'}
              className="w-11 h-11 rounded-full object-cover border-2 border-[#D4AF37]"
            />
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-serif font-bold text-[#2C241E]">
                  {currentUser.displayName || 'Devoto Anónimo'}
                </h4>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <UserCheck className="w-3 h-3" /> En línea
                </span>
              </div>
              <p className="text-xs text-[#6B5E4C]">
                {currentUser.email || 'Cuenta de Devoto Conectada'}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#FCFAF7] border border-[#E5E0D8] rounded-2xl text-[#D4AF37]">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-bold text-[#2C241E]">Acceso a la Red de Oración</h4>
              <p className="text-xs text-[#6B5E4C]">Inicia sesión para interactuar, agregar amigos y publicar</p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2">
          {currentUser ? (
            <button
              onClick={handleSignOut}
              className="px-4 py-2 bg-[#FCFAF7] border border-[#E5E0D8] hover:border-red-300 hover:text-red-700 rounded-full text-xs font-bold text-[#2C241E] flex items-center gap-1.5 transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Cerrar Sesión</span>
            </button>
          ) : (
            <>
              <button
                onClick={handleGoogleLogin}
                className="px-4 py-2 bg-[#2C241E] text-white hover:bg-[#B8860B] rounded-full text-xs font-bold flex items-center gap-2 shadow-xs transition-all ring-1 ring-[#D4AF37]"
              >
                <LogIn className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Ingresar con Google</span>
              </button>
              <button
                onClick={handleAnonymousLogin}
                className="px-4 py-2 bg-[#FCFAF7] border border-[#E5E0D8] hover:bg-white rounded-full text-xs font-bold text-[#2C241E] transition-all"
              >
                Ingreso Rápido
              </button>
            </>
          )}
        </div>
      </div>

      {/* Share Invitation & Contacts Integration Card */}
      <div className="bg-[#2C241E] text-[#FFF8E7] rounded-3xl p-6 sm:p-8 shadow-sm space-y-4 border border-[#D4AF37]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="font-serif text-xl sm:text-2xl font-bold flex items-center gap-2 text-white">
              <Share2 className="w-5 h-5 text-[#D4AF37]" />
              <span>Invita a tus Hermanos y Amigos a Orar Juntos</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#E5E0D8] max-w-xl leading-relaxed">
              Comparte tu enlace personal para vincular amigos en la fe y recibir notificaciones cuando tus seres queridos enciendan una vela o publiquen una intención.
            </p>
          </div>

          <button
            onClick={copyShareInviteLink}
            className="bg-[#D4AF37] text-[#2C241E] font-bold px-6 py-3 rounded-full text-xs sm:text-sm hover:bg-[#B8860B] hover:text-white flex items-center gap-2 transition-all shadow-xs shrink-0"
          >
            {copiedLink ? <Check className="w-4 h-4 text-green-900" /> : <Share2 className="w-4 h-4" />}
            <span>{copiedLink ? '¡Enlace de Invitación Copiado!' : 'Copiar Enlace de Invitación'}</span>
          </button>
        </div>
      </div>

      {/* Grid: Prayer Intentions Wall (Left) + Friends/Accounts System (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Intention Wall with Moderation */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-bold text-[#2C241E] flex items-center gap-2">
              <Flame className="w-5 h-5 text-[#D4AF37]" />
              <span>Muro de Peticiones y Velas Encendidas</span>
            </h3>

            <button
              onClick={() => {
                if (!currentUser) {
                  alert("Por favor inicia sesión con Google o de forma rápida para publicar tus peticiones.");
                  return;
                }
                setShowNewIntentionModal(true);
              }}
              className="bg-[#2C241E] text-white hover:bg-[#B8860B] px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all ring-1 ring-[#D4AF37]"
            >
              <Plus className="w-4 h-4 text-[#D4AF37]" />
              <span>Publicar Petición</span>
            </button>
          </div>

          {/* Intentions List */}
          <div className="space-y-4">
            {intentions.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 text-center border border-[#E5E0D8] space-y-2">
                <Flame className="w-8 h-8 text-[#D4AF37] mx-auto animate-bounce" />
                <h4 className="font-serif font-bold text-base text-[#2C241E]">No hay intenciones activas</h4>
                <p className="text-xs text-[#6B5E4C]">Sé el primero en encender la llama de la oración comunitaria hoy.</p>
              </div>
            ) : (
              intentions.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-6 border border-[#E5E0D8] shadow-sm space-y-4 transition-all hover:border-[#D4AF37]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={item.authorAvatar} alt={item.authorName} className="w-10 h-10 rounded-full object-cover border border-[#E5E0D8]" />
                      <div>
                        <h4 className="font-serif text-sm font-bold text-[#2C241E]">{item.authorName}</h4>
                        <span className="text-[10px] text-[#6B5E4C]">{item.createdAt}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] bg-[#FCFAF7] text-[#D4AF37] px-3 py-1 rounded-full border border-[#E5E0D8]">
                        {item.category}
                      </span>
                      {currentUser && (
                        <button
                          onClick={() => handleReportIntention(item)}
                          title="Reportar contenido inapropiado"
                          className="text-gray-400 hover:text-red-600 p-1 rounded-full transition-colors"
                        >
                          <ShieldAlert className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#2C241E] leading-relaxed font-serif">
                    "{item.intentionText}"
                  </p>

                  <div className="flex items-center justify-between border-t border-[#E5E0D8] pt-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#6B5E4C]">
                      <Flame className={`w-4 h-4 ${item.candlesLitCount > 0 ? 'text-[#D4AF37] animate-pulse' : 'text-gray-400'}`} />
                      <span>{item.candlesLitCount} Velas Encendidas</span>
                    </div>

                    <button
                      onClick={() => handleToggleCandle(item)}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                        item.userHasLitCandle
                          ? 'bg-[#D4AF37] text-[#2C241E] shadow-xs ring-1 ring-[#2C241E]'
                          : 'bg-[#FCFAF7] text-[#2C241E] border border-[#E5E0D8] hover:border-[#D4AF37]'
                      }`}
                    >
                      <Flame className="w-3.5 h-3.5" />
                      <span>{item.userHasLitCandle ? '¡Vela Encendida! 🕯️' : 'Unirme en Oración (Encender Vela)'}</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Real-Time Friends & Accounts System */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-[#E5E0D8] shadow-sm space-y-6">
          <h3 className="font-serif text-lg font-bold text-[#2C241E] flex items-center justify-between border-b border-[#E5E0D8] pb-3">
            <span className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[#D4AF37]" />
              <span>Red de Amigos y Devotos</span>
            </span>
            <span className="text-xs bg-[#FCFAF7] text-[#D4AF37] px-2.5 py-0.5 rounded-full border border-[#E5E0D8] font-bold">
              {friendships.filter(f => f.status === 'accepted').length} Amigos
            </span>
          </h3>

          {/* Search Users Form */}
          {currentUser && (
            <form onSubmit={handleSearchUsers} className="space-y-2">
              <label className="text-[11px] font-bold text-[#6B5E4C] uppercase tracking-wider block">
                Buscar Hermanos en la Fe
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchUserQuery}
                  onChange={(e) => setSearchUserQuery(e.target.value)}
                  placeholder="Buscar por nombre o correo..."
                  className="w-full bg-[#FCFAF7] border border-[#E5E0D8] rounded-full pl-3.5 pr-9 py-2 text-xs text-[#2C241E] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-2 text-[#6B5E4C] hover:text-[#2C241E]"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* Search Results */}
          {searchedUsers.length > 0 && (
            <div className="bg-[#FCFAF7] border border-[#D4AF37] p-3 rounded-2xl space-y-2">
              <span className="text-[10px] uppercase font-bold text-[#D4AF37]">Resultados de Búsqueda</span>
              {searchedUsers.map(user => (
                <div key={user.uid} className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-[#E5E0D8]">
                  <div className="flex items-center gap-2">
                    <img src={user.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'} className="w-7 h-7 rounded-full object-cover" />
                    <div>
                      <h5 className="font-serif text-xs font-bold text-[#2C241E]">{user.displayName}</h5>
                      <p className="text-[9px] text-[#6B5E4C]">{user.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSendFriendRequest(user)}
                    className="bg-[#2C241E] text-white text-[10px] font-bold px-2.5 py-1 rounded-full hover:bg-[#B8860B]"
                  >
                    + Solicitar
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Friends List & Requests */}
          <div className="space-y-3">
            {friendships.length === 0 ? (
              <div className="text-center py-6 text-xs text-[#6B5E4C] bg-[#FCFAF7] rounded-2xl p-4 border border-[#E5E0D8]">
                Aún no tienes solicitudes ni amigos conectados en tu red. ¡Busca hermanos o envía tu enlace de invitación!
              </div>
            ) : (
              friendships.map((f) => {
                const isIncomingRequest = f.status === 'pending' && f.requestedBy !== currentUser?.uid;
                const otherName = f.user1Uid === currentUser?.uid ? f.user2Name : f.user1Name;
                const otherAvatar = f.user1Uid === currentUser?.uid ? f.user2Avatar : f.user1Avatar;

                return (
                  <div
                    key={f.id}
                    className="bg-[#FCFAF7] p-3.5 rounded-2xl border border-[#E5E0D8] flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <img 
                        src={otherAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'} 
                        alt={otherName || 'Amigo'} 
                        className="w-9 h-9 rounded-full object-cover border border-[#E5E0D8]" 
                      />
                      <div>
                        <h5 className="font-serif text-xs font-bold text-[#2C241E]">{otherName}</h5>
                        <span className="text-[10px] text-[#6B5E4C]">
                          {f.status === 'accepted' ? 'Unido a tu red' : isIncomingRequest ? 'Te envió solicitud' : 'Solicitud enviada'}
                        </span>
                      </div>
                    </div>

                    {f.status === 'accepted' ? (
                      <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-full font-bold">
                        Amigo
                      </span>
                    ) : isIncomingRequest ? (
                      <button
                        onClick={() => handleAcceptFriendRequest(f)}
                        className="bg-emerald-700 text-white text-[10px] font-bold px-3 py-1 rounded-full hover:bg-emerald-800 transition-all shadow-xs"
                      >
                        Aceptar
                      </button>
                    ) : (
                      <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full font-bold">
                        Pendiente
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="bg-[#FCFAF7] p-4 rounded-2xl border border-[#E5E0D8] text-xs text-[#6B5E4C] space-y-1">
            <p className="font-bold text-[#2C241E]">🛡️ Sistema de Moderación Activa</p>
            <p>Todas las intenciones se analizan automáticamente mediante algoritmos de contenido sacro y moderación comunitaria.</p>
          </div>
        </div>

      </div>

      {/* Modal: New Intention */}
      {showNewIntentionModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border-2 border-[#D4AF37] space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-3">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-serif text-xl font-bold text-[#2C241E]">
                  Publicar Petición de Oración
                </h3>
              </div>
              <button
                onClick={() => setShowNewIntentionModal(false)}
                className="text-gray-400 hover:text-black font-bold text-lg"
              >
                ✕
              </button>
            </div>

            {moderationWarning && (
              <div className="bg-amber-50 border border-amber-300 rounded-2xl p-3 text-xs text-amber-900 font-semibold flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{moderationWarning}</span>
              </div>
            )}

            <form onSubmit={handleCreateIntention} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#2C241E] uppercase block mb-1">Nombre o Seudónimo en la Red</label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder={userProfile?.displayName || "Ej: Hermana María o Devoto Anónimo"}
                  className="w-full bg-[#FCFAF7] border border-[#E5E0D8] rounded-xl p-3 text-sm text-[#2C241E] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#2C241E] uppercase block mb-1">Categoría</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-[#FCFAF7] border border-[#E5E0D8] rounded-xl p-3 text-sm text-[#2C241E] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                >
                  <option value="Salud">Salud y Enfermos</option>
                  <option value="Paz">Paz del Mundo y Familias</option>
                  <option value="Vocaciones">Vocaciones Sacerdotales</option>
                  <option value="Difuntos">Fieles Difuntos</option>
                  <option value="Agradecimiento">Agradecimiento</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-[#2C241E] uppercase block mb-1">Intención de Oración</label>
                <textarea
                  rows={4}
                  required
                  value={intentionText}
                  onChange={(e) => {
                    setIntentionText(e.target.value);
                    if (moderationWarning) setModerationWarning(null);
                  }}
                  placeholder="Describe la petición por la cual deseas que la comunidad encienda velas y ore..."
                  className="w-full bg-[#FCFAF7] border border-[#E5E0D8] rounded-xl p-3 text-sm text-[#2C241E] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
                <span className="text-[10px] text-[#6B5E4C] block mt-1">
                  Protegido por el Algoritmo de Moderación Sacra. Mínimo 10 caracteres.
                </span>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewIntentionModal(false)}
                  className="px-4 py-2 text-xs font-bold text-gray-600 hover:text-black"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#2C241E] text-white font-bold px-6 py-2.5 rounded-full text-xs hover:bg-[#B8860B] shadow-xs ring-1 ring-[#D4AF37] transition-all"
                >
                  {isSubmitting ? 'Guardando en Firestore...' : 'Publicar e Iniciar Cadena'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
