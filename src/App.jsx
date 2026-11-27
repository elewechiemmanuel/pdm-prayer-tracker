import React, { useState, useEffect, useMemo } from 'react';
import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithCustomToken, 
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  updateProfile
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  onSnapshot,
  doc,
  updateDoc,
  arrayUnion
} from 'firebase/firestore';
import { 
  Flame, 
  Calendar, 
  Clock, 
  BookOpen, 
  LogOut, 
  User, 
  Plus, 
  TrendingUp, 
  Sparkles, 
  Trophy, 
  CheckCircle2, 
  Lock,
  Mail,
  Sun,
  Moon,
  Info,
  Users,
  Award,
  BookmarkCheck,
  Compass,
  CheckSquare,
  MessageSquare,
  Send,
  Search,
  CornerDownRight
} from 'lucide-react';

// --- Firebase Initialization ---
const firebaseConfig = typeof __firebase_config !== 'undefined' 
  ? JSON.parse(__firebase_config) 
  : {
      apiKey: "AIzaSyDud0gZTK0GbqfmJZffx5YHG92-wWWZYAo",
      authDomain: "pdmprayermillagetracker.firebaseapp.com",
      projectId: "pdmprayermillagetracker",
      storageBucket: "pdmprayermillagetracker.firebasestorage.app",
      messagingSenderId: "159381550823",
      appId: "1:159381550823:web:dc594ee0237dafa37f9442",
      measurementId: "G-R66H3MBKEN"
    };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'pdm-prayer-mileage-tracker';

// --- Complete 66 Books of the Bible with Accurate Chapter Counts ---
const BIBLE_BOOKS = [
  // Old Testament (39 Books)
  { name: 'Genesis', chapters: 50, testament: 'OT' },
  { name: 'Exodus', chapters: 40, testament: 'OT' },
  { name: 'Leviticus', chapters: 27, testament: 'OT' },
  { name: 'Numbers', chapters: 36, testament: 'OT' },
  { name: 'Deuteronomy', chapters: 34, testament: 'OT' },
  { name: 'Joshua', chapters: 24, testament: 'OT' },
  { name: 'Judges', chapters: 21, testament: 'OT' },
  { name: 'Ruth', chapters: 4, testament: 'OT' },
  { name: '1 Samuel', chapters: 31, testament: 'OT' },
  { name: '2 Samuel', chapters: 24, testament: 'OT' },
  { name: '1 Kings', chapters: 22, testament: 'OT' },
  { name: '2 Kings', chapters: 25, testament: 'OT' },
  { name: '1 Chronicles', chapters: 29, testament: 'OT' },
  { name: '2 Chronicles', chapters: 36, testament: 'OT' },
  { name: 'Ezra', chapters: 10, testament: 'OT' },
  { name: 'Nehemiah', chapters: 13, testament: 'OT' },
  { name: 'Esther', chapters: 10, testament: 'OT' },
  { name: 'Job', chapters: 42, testament: 'OT' },
  { name: 'Psalms', chapters: 150, testament: 'OT' },
  { name: 'Proverbs', chapters: 31, testament: 'OT' },
  { name: 'Ecclesiastes', chapters: 12, testament: 'OT' },
  { name: 'Song of Solomon', chapters: 8, testament: 'OT' },
  { name: 'Isaiah', chapters: 66, testament: 'OT' },
  { name: 'Jeremiah', chapters: 52, testament: 'OT' },
  { name: 'Lamentations', chapters: 5, testament: 'OT' },
  { name: 'Ezekiel', chapters: 48, testament: 'OT' },
  { name: 'Daniel', chapters: 12, testament: 'OT' },
  { name: 'Hosea', chapters: 14, testament: 'OT' },
  { name: 'Joel', chapters: 3, testament: 'OT' },
  { name: 'Amos', chapters: 9, testament: 'OT' },
  { name: 'Obadiah', chapters: 1, testament: 'OT' },
  { name: 'Jonah', chapters: 4, testament: 'OT' },
  { name: 'Micah', chapters: 7, testament: 'OT' },
  { name: 'Nahum', chapters: 3, testament: 'OT' },
  { name: 'Habakkuk', chapters: 3, testament: 'OT' },
  { name: 'Zephaniah', chapters: 3, testament: 'OT' },
  { name: 'Haggai', chapters: 2, testament: 'OT' },
  { name: 'Zechariah', chapters: 14, testament: 'OT' },
  { name: 'Malachi', chapters: 4, testament: 'OT' },
  // New Testament (27 Books)
  { name: 'Matthew', chapters: 28, testament: 'NT' },
  { name: 'Mark', chapters: 16, testament: 'NT' },
  { name: 'Luke', chapters: 24, testament: 'NT' },
  { name: 'John', chapters: 21, testament: 'NT' },
  { name: 'Acts', chapters: 28, testament: 'NT' },
  { name: 'Romans', chapters: 16, testament: 'NT' },
  { name: '1 Corinthians', chapters: 16, testament: 'NT' },
  { name: '2 Corinthians', chapters: 13, testament: 'NT' },
  { name: 'Galatians', chapters: 6, testament: 'NT' },
  { name: 'Ephesians', chapters: 6, testament: 'NT' },
  { name: 'Philippians', chapters: 4, testament: 'NT' },
  { name: 'Colossians', chapters: 4, testament: 'NT' },
  { name: '1 Thessalonians', chapters: 5, testament: 'NT' },
  { name: '2 Thessalonians', chapters: 3, testament: 'NT' },
  { name: '1 Timothy', chapters: 6, testament: 'NT' },
  { name: '2 Timothy', chapters: 4, testament: 'NT' },
  { name: 'Titus', chapters: 3, testament: 'NT' },
  { name: 'Philemon', chapters: 1, testament: 'NT' },
  { name: 'Hebrews', chapters: 13, testament: 'NT' },
  { name: 'James', chapters: 5, testament: 'NT' },
  { name: '1 Peter', chapters: 5, testament: 'NT' },
  { name: '2 Peter', chapters: 3, testament: 'NT' },
  { name: '1 John', chapters: 5, testament: 'NT' },
  { name: '2 John', chapters: 1, testament: 'NT' },
  { name: '3 John', chapters: 1, testament: 'NT' },
  { name: 'Jude', chapters: 1, testament: 'NT' },
  { name: 'Revelation', chapters: 22, testament: 'NT' }
];

// --- 30-Day Challenge Window: Dec 1 – Dec 30, 2026 ---
const BIBLE_UNLOCK_DATE = '2026-12-01';
const BIBLE_CHALLENGE_START = '2026-12-01';
const BIBLE_CHALLENGE_END = '2026-12-30';
const BIBLE_GOAL_SM = 150;

const CHALLENGE_DAYS = Array.from({ length: 30 }, (_, idx) => {
  const dayNum = idx + 1;
  const padded = String(dayNum).padStart(2, '0');
  return {
    day: dayNum,
    date: `2026-12-${padded}`,
    label: `Dec ${dayNum}, 2026`
  };
});

const FORUM_CATEGORIES = [
  'Bible Study Insights',
  'Prayer Requests',
  '30-Day Challenge (Dec 1–30)',
  'General Encouragement'
];

function formatChapterRanges(chapterNums) {
  if (!chapterNums || chapterNums.length === 0) return '';
  const sorted = [...new Set(chapterNums)].sort((a, b) => a - b);
  const ranges = [];
  let start = sorted[0];
  let end = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === end + 1) {
      end = sorted[i];
    } else {
      ranges.push(start === end ? `${start}` : `${start}–${end}`);
      start = sorted[i];
      end = sorted[i];
    }
  }
  ranges.push(start === end ? `${start}` : `${start}–${end}`);
  return ranges.join(', ');
}

function formatTimeAgo(isoString) {
  if (!isoString) return 'Just now';
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(isoString).getTime()) / 1000));
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay}d ago`;
}

export default function App() {
  const todayIso = new Date().toISOString().split('T')[0];
  const isBibleStudyUnlocked = todayIso >= BIBLE_UNLOCK_DATE;

  const daysUntilDec1 = useMemo(() => {
    const startMs = new Date(`${BIBLE_UNLOCK_DATE}T00:00:00`).getTime();
    const nowMs = new Date(`${todayIso}T00:00:00`).getTime();
    return Math.max(0, Math.ceil((startMs - nowMs) / (1000 * 60 * 60 * 24)));
  }, [todayIso]);

  // Auth state
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup' | 'forgot'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [isSendingReset, setIsSendingReset] = useState(false);

  // Module Mode: 'bible' | 'prayer'
  const [trackerMode, setTrackerMode] = useState(isBibleStudyUnlocked ? 'bible' : 'prayer');

  useEffect(() => {
    if (!isBibleStudyUnlocked && trackerMode === 'bible') {
      setTrackerMode('prayer');
    } else if (isBibleStudyUnlocked && trackerMode !== 'bible') {
      setTrackerMode('bible');
    }
  }, [isBibleStudyUnlocked, trackerMode]);

  const isBibleMode = trackerMode === 'bible' && isBibleStudyUnlocked;

  // Main UI State
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard'); 
  const [leaderboardTab, setLeaderboardTab] = useState('30days');

  // Prayer Logging Form State (Preserved Intact)
  const [logHours, setLogHours] = useState(1);
  const [logMinutes, setLogMinutes] = useState(0);
  const [prayerCategory, setPrayerCategory] = useState('Personal Prayer');
  const [logDate, setLogDate] = useState(new Date().toISOString().split('T')[0]);
  const [reflection, setReflection] = useState('');
  const [logSuccess, setLogSuccess] = useState('');
  const [logError, setLogError] = useState('');
  const [isSubmittingLog, setIsSubmittingLog] = useState(false);

  // Flexible Bible Chapter Picker & Daily Logging State
  const [testamentFilter, setTestamentFilter] = useState('ALL'); // 'ALL' | 'OT' | 'NT'
  const [selectedBook, setSelectedBook] = useState('John');
  const [selectedChapters, setSelectedChapters] = useState([1, 2, 3]);
  const [rangeFrom, setRangeFrom] = useState(1);
  const [rangeTo, setRangeTo] = useState(3);
  const [didJournal, setDidJournal] = useState(true);
  const [versesMemorized, setVersesMemorized] = useState(0);
  const [didDeepDive, setDidDeepDive] = useState(false);
  const [bibleDate, setBibleDate] = useState(new Date().toISOString().split('T')[0]);
  const [bibleTakeaway, setBibleTakeaway] = useState('');
  const [bibleActionStep, setBibleActionStep] = useState('');

  // Discussion Forum & Comments State
  const [discussionPosts, setDiscussionPosts] = useState([]);
  const [forumCategoryFilter, setForumCategoryFilter] = useState('ALL');
  const [forumSearch, setForumSearch] = useState('');
  const [postCategory, setPostCategory] = useState('Bible Study Insights');
  const [postPassageTag, setPostPassageTag] = useState('');
  const [postContent, setPostContent] = useState('');
  const [postError, setPostError] = useState('');
  const [postSuccess, setPostSuccess] = useState('');
  const [isPostingDiscussion, setIsPostingDiscussion] = useState(false);
  const [replyDrafts, setReplyDrafts] = useState({}); // { [postId]: string }
  const [submittingReplyId, setSubmittingReplyId] = useState(null);

  // Firestore Data State
  const [userLogs, setUserLogs] = useState([]);
  const [communityLogs, setCommunityLogs] = useState([]);
  const [userBibleLogs, setUserBibleLogs] = useState([]);
  const [communityBibleLogs, setCommunityBibleLogs] = useState([]);

  const challengeContext = useMemo(() => {
    const activeDay = CHALLENGE_DAYS.find(d => d.date === todayIso);
    if (activeDay) {
      return { status: 'active', currentDay: activeDay, daysUntilStart: 0 };
    }
    if (todayIso < BIBLE_CHALLENGE_START) {
      const startMs = new Date(`${BIBLE_CHALLENGE_START}T00:00:00`).getTime();
      const nowMs = new Date(`${todayIso}T00:00:00`).getTime();
      const diffDays = Math.max(1, Math.ceil((startMs - nowMs) / (1000 * 60 * 60 * 24)));
      return { status: 'upcoming', currentDay: CHALLENGE_DAYS[0], daysUntilStart: diffDays };
    }
    return { status: 'completed', currentDay: CHALLENGE_DAYS[29], daysUntilStart: 0 };
  }, [todayIso]);

  const filteredBooks = useMemo(() => {
    if (testamentFilter === 'ALL') return BIBLE_BOOKS;
    return BIBLE_BOOKS.filter(b => b.testament === testamentFilter);
  }, [testamentFilter]);

  const activeBookObj = useMemo(() => {
    return BIBLE_BOOKS.find(b => b.name === selectedBook) || BIBLE_BOOKS[0];
  }, [selectedBook]);

  const handleTestamentChange = (filter) => {
    setTestamentFilter(filter);
    const list = filter === 'ALL' ? BIBLE_BOOKS : BIBLE_BOOKS.filter(b => b.testament === filter);
    if (!list.some(b => b.name === selectedBook) && list.length > 0) {
      const firstBook = list[0];
      setSelectedBook(firstBook.name);
      const initialEnd = Math.min(3, firstBook.chapters);
      setRangeFrom(1);
      setRangeTo(initialEnd);
      setSelectedChapters(Array.from({ length: initialEnd }, (_, i) => i + 1));
    }
  };

  const handleBookChange = (bookName) => {
    setSelectedBook(bookName);
    const book = BIBLE_BOOKS.find(b => b.name === bookName);
    const maxCh = book ? book.chapters : 1;
    const defaultEnd = Math.min(3, maxCh);
    setRangeFrom(1);
    setRangeTo(defaultEnd);
    setSelectedChapters(Array.from({ length: defaultEnd }, (_, i) => i + 1));
  };

  const toggleChapter = (chNum) => {
    setSelectedChapters(prev =>
      prev.includes(chNum)
        ? prev.filter(c => c !== chNum)
        : [...prev, chNum].sort((a, b) => a - b)
    );
  };

  const applyChapterRange = () => {
    const maxCh = activeBookObj.chapters;
    const start = Math.max(1, Math.min(maxCh, parseInt(rangeFrom, 10) || 1));
    const end = Math.max(start, Math.min(maxCh, parseInt(rangeTo, 10) || start));
    setRangeFrom(start);
    setRangeTo(end);
    const rangeList = [];
    for (let i = start; i <= end; i++) {
      rangeList.push(i);
    }
    setSelectedChapters(rangeList);
  };

  const calculatedScriptureMiles = useMemo(() => {
    const chMiles = selectedChapters.length * 1;
    const journalMiles = didJournal ? 2 : 0;
    const memMiles = Math.max(0, Number(versesMemorized) || 0) * 2;
    const deepDiveMiles = didDeepDive ? 5 : 0;
    return chMiles + journalMiles + memMiles + deepDiveMiles;
  }, [selectedChapters, didJournal, versesMemorized, didDeepDive]);

  // 1. Initialize Auth
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        }
      } catch (err) {
        console.warn("Auth token fallback:", err);
      }
    };
    initAuth();

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // 2. Fetch Logs & Discussion Posts from Firestore
  useEffect(() => {
    if (!user) return;

    const publicPrayerRef = collection(db, 'artifacts', appId, 'public', 'data', 'prayerLogs');
    const unsubPublicPrayer = onSnapshot(
      publicPrayerRef,
      (snapshot) => {
        const logs = [];
        snapshot.forEach((docSnap) => logs.push({ id: docSnap.id, ...docSnap.data() }));
        logs.sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date));
        setCommunityLogs(logs);
      },
      (err) => console.error("Error fetching community prayer logs:", err)
    );

    const privatePrayerRef = collection(db, 'artifacts', appId, 'users', user.uid, 'prayerLogs');
    const unsubPrivatePrayer = onSnapshot(
      privatePrayerRef,
      (snapshot) => {
        const logs = [];
        snapshot.forEach((docSnap) => logs.push({ id: docSnap.id, ...docSnap.data() }));
        logs.sort((a, b) => new Date(b.date) - new Date(a.date));
        setUserLogs(logs);
      },
      (err) => console.error("Error fetching user prayer logs:", err)
    );

    const publicBibleRef = collection(db, 'artifacts', appId, 'public', 'data', 'bibleStudyLogs');
    const unsubPublicBible = onSnapshot(
      publicBibleRef,
      (snapshot) => {
        const logs = [];
        snapshot.forEach((docSnap) => logs.push({ id: docSnap.id, ...docSnap.data() }));
        logs.sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date));
        setCommunityBibleLogs(logs);
      },
      (err) => console.error("Error fetching community bible logs:", err)
    );

    const privateBibleRef = collection(db, 'artifacts', appId, 'users', user.uid, 'bibleStudyLogs');
    const unsubPrivateBible = onSnapshot(
      privateBibleRef,
      (snapshot) => {
        const logs = [];
        snapshot.forEach((docSnap) => logs.push({ id: docSnap.id, ...docSnap.data() }));
        logs.sort((a, b) => new Date(b.date) - new Date(a.date));
        setUserBibleLogs(logs);
      },
      (err) => console.error("Error fetching user bible logs:", err)
    );

    const forumRef = collection(db, 'artifacts', appId, 'public', 'data', 'discussionPosts');
    const unsubForum = onSnapshot(
      forumRef,
      (snapshot) => {
        const posts = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          posts.push({
            id: docSnap.id,
            ...data,
            replies: Array.isArray(data.replies) ? data.replies : []
          });
        });
        posts.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        setDiscussionPosts(posts);
      },
      (err) => console.error("Error fetching discussion posts:", err)
    );

    return () => {
      unsubPublicPrayer();
      unsubPrivatePrayer();
      unsubPublicBible();
      unsubPrivateBible();
      unsubForum();
    };
  }, [user]);

  // Auth Functions
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (authMode === 'signup') {
      if (!fullName.trim()) {
        setAuthError('Please enter your full name');
        return;
      }
      if (password.length < 6) {
        setAuthError('Password must be at least 6 characters');
        return;
      }
      try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(res.user, { displayName: fullName });
        setUser({ ...res.user, displayName: fullName });
      } catch (err) {
        setAuthError(err.message.replace('Firebase:', '').trim());
      }
    } else if (authMode === 'login') {
      try {
        await signInWithEmailAndPassword(auth, email, password);
      } catch (err) {
        setAuthError('Invalid email or password credential.');
      }
    }
  };

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!email.trim()) {
      setAuthError('Please enter your email address to reset your password.');
      return;
    }

    setIsSendingReset(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setAuthSuccess('Password reset link sent! Please check your email inbox (and spam folder).');
    } catch (err) {
      if (err.code === 'auth/user-not-found') {
        setAuthError('No account found with this email address.');
      } else if (err.code === 'auth/invalid-email') {
        setAuthError('Please enter a valid email address.');
      } else {
        setAuthError('Failed to send reset email. Please try again.');
      }
    } finally {
      setIsSendingReset(false);
    }
  };

  const handleSignOut = () => {
    signOut(auth);
  };

  // Prayer Log Submission (Deactivated when Bible Study is Active)
  const handleLogSubmit = async (e) => {
    e.preventDefault();
    setLogError('');
    setLogSuccess('');

    if (isBibleMode) {
      setLogError('Prayer Mileage is paused while the 30-Day Bible Study is active.');
      return;
    }

    const hrs = Math.max(0, Math.min(3, parseInt(logHours, 10) || 0));
    const mins = Math.max(0, Math.min(59, parseInt(logMinutes, 10) || 0));
    const totalHours = hrs + (mins / 60);

    if (hrs === 3 && mins > 0) {
      setLogError('Maximum allowed daily prayer time is 3 hours.');
      return;
    }
    if (totalHours < 0.5) {
      setLogError('Minimum prayer time required is 30 minutes.');
      return;
    }
    if (totalHours > 3.0) {
      setLogError('Maximum allowed daily prayer time is 3 hours.');
      return;
    }

    setIsSubmittingLog(true);

    try {
      const displayName = user?.displayName || user?.email?.split('@')[0] || 'Prayer Warrior';
      const newEntry = {
        userId: user.uid,
        userName: displayName,
        duration: Number(totalHours.toFixed(2)),
        displayDuration: `${hrs}h ${mins}m`,
        category: prayerCategory,
        date: logDate,
        reflection: reflection.trim(),
        createdAt: new Date().toISOString()
      };

      await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'prayerLogs'), newEntry);
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'prayerLogs'), newEntry);

      setLogSuccess(`Successfully recorded ${hrs}h ${mins}m of prayer!`);
      setReflection('');
      setLogHours(1);
      setLogMinutes(0);
      setPrayerCategory('Personal Prayer');

      setTimeout(() => {
        setLogSuccess('');
        setActiveTab('dashboard');
      }, 1500);
    } catch (err) {
      setLogError('Failed to record prayer session. Please try again.');
      console.error(err);
    } finally {
      setIsSubmittingLog(false);
    }
  };

  // Flexible Bible Study Log Submission
  const handleBibleLogSubmit = async (e) => {
    e.preventDefault();
    setLogError('');
    setLogSuccess('');

    if (!isBibleStudyUnlocked) {
      setLogError('30-Day Bible Study Mileage unlocks on December 1, 2026.');
      return;
    }

    const chCount = selectedChapters.length;
    const vCount = Math.max(0, parseInt(versesMemorized, 10) || 0);

    if (chCount === 0 && !didJournal && vCount === 0 && !didDeepDive) {
      setLogError('Please select at least 1 Bible chapter covered or a study activity.');
      return;
    }

    if (didJournal && !bibleTakeaway.trim()) {
      setLogError('Please enter a 1-sentence takeaway to earn the +2 SM journaling bonus.');
      return;
    }

    setIsSubmittingLog(true);

    try {
      const displayName = user?.displayName || user?.email?.split('@')[0] || 'Berean Student';
      const formattedRange = formatChapterRanges(selectedChapters);
      const passageLabel = chCount > 0 ? `${selectedBook} ${formattedRange}` : `${selectedBook} (Study & Meditation)`;

      const newBibleEntry = {
        userId: user.uid,
        userName: displayName,
        book: selectedBook,
        testament: activeBookObj.testament,
        chapterNumbers: selectedChapters,
        chapters: chCount,
        passage: passageLabel,
        didJournal,
        versesMemorized: vCount,
        didDeepDive,
        scriptureMiles: calculatedScriptureMiles,
        date: bibleDate,
        takeaway: bibleTakeaway.trim(),
        actionStep: bibleActionStep.trim(),
        createdAt: new Date().toISOString()
      };

      await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'bibleStudyLogs'), newBibleEntry);
      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'bibleStudyLogs'), newBibleEntry);

      setLogSuccess(`Logged +${calculatedScriptureMiles} Scripture Miles (${passageLabel})!`);
      setBibleTakeaway('');
      setBibleActionStep('');
      setVersesMemorized(0);
      setDidDeepDive(false);

      setTimeout(() => {
        setLogSuccess('');
        setActiveTab('dashboard');
      }, 1500);
    } catch (err) {
      setLogError('Failed to record Bible study mileage. Please try again.');
      console.error(err);
    } finally {
      setIsSubmittingLog(false);
    }
  };

  // Create New Forum Discussion Post
  const handleCreatePost = async (e) => {
    e.preventDefault();
    setPostError('');
    setPostSuccess('');

    if (!postContent.trim()) {
      setPostError('Please share a thought, insight, or prayer burden before posting.');
      return;
    }

    setIsPostingDiscussion(true);
    try {
      const authorName = user?.displayName || user?.email?.split('@')[0] || 'Believer';
      const newPost = {
        userId: user.uid,
        authorName,
        category: postCategory,
        passageTag: postPassageTag.trim(),
        content: postContent.trim(),
        replies: [],
        createdAt: new Date().toISOString()
      };

      await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'discussionPosts'), newPost);
      setPostContent('');
      setPostPassageTag('');
      setPostSuccess('Shared with the community!');
      setTimeout(() => setPostSuccess(''), 2000);
    } catch (err) {
      setPostError('Could not publish post. Please try again.');
      console.error(err);
    } finally {
      setIsPostingDiscussion(false);
    }
  };

  // Add Comment / Reply to an Existing Forum Post
  const handleAddReply = async (e, postId) => {
    e.preventDefault();
    const draftText = (replyDrafts[postId] || '').trim();
    if (!draftText) return;

    setSubmittingReplyId(postId);
    try {
      const authorName = user?.displayName || user?.email?.split('@')[0] || 'Believer';
      const replyObj = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        userId: user.uid,
        authorName,
        content: draftText,
        createdAt: new Date().toISOString()
      };

      const postRef = doc(db, 'artifacts', appId, 'public', 'data', 'discussionPosts', postId);
      await updateDoc(postRef, {
        replies: arrayUnion(replyObj)
      });

      setReplyDrafts(prev => ({ ...prev, [postId]: '' }));
    } catch (err) {
      console.error('Error posting reply:', err);
    } finally {
      setSubmittingReplyId(null);
    }
  };

  // Filtered Discussion Posts
  const visiblePosts = useMemo(() => {
    const query = forumSearch.trim().toLowerCase();
    return discussionPosts.filter(post => {
      const matchesCat = forumCategoryFilter === 'ALL' || post.category === forumCategoryFilter;
      if (!matchesCat) return false;
      if (!query) return true;
      const inContent = (post.content || '').toLowerCase().includes(query);
      const inAuthor = (post.authorName || '').toLowerCase().includes(query);
      const inTag = (post.passageTag || '').toLowerCase().includes(query);
      const inReplies = (post.replies || []).some(r => (r.content || '').toLowerCase().includes(query));
      return inContent || inAuthor || inTag || inReplies;
    });
  }, [discussionPosts, forumCategoryFilter, forumSearch]);

  // Calculations: User Prayer Stats (Untouched)
  const userStats = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    const now = new Date();
    
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(now.getDate() - 30);
    thirtyDaysAgo.setHours(0, 0, 0, 0);

    let todayHours = 0;
    let weekHours = 0;
    let total30DayHours = 0;

    userLogs.forEach(log => {
      const logDateObj = new Date(log.date);
      const hrs = Number(log.duration) || 0;
      if (log.date === todayStr) todayHours += hrs;
      if (logDateObj >= startOfWeek) weekHours += hrs;
      if (logDateObj >= thirtyDaysAgo) total30DayHours += hrs;
    });

    const goal30Day = 60;
    const progressPercent = Math.min(100, Math.round((total30DayHours / goal30Day) * 100));

    return {
      todayHours,
      weekHours,
      total30DayHours,
      goal30Day,
      progressPercent,
      totalEntries: userLogs.length
    };
  }, [userLogs]);

  // Calculations: User Bible Study Mileage Stats
  const userBibleStats = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    let todaySM = 0;
    let challengeSM = 0;
    let challengeChapters = 0;
    let allTimeSM = 0;
    const activeChallengeDates = new Set();
    const bookChapterMap = {};

    userBibleLogs.forEach(log => {
      const sm = Number(log.scriptureMiles) || 0;
      const ch = Number(log.chapters) || 0;
      allTimeSM += sm;

      if (log.date === todayStr) {
        todaySM += sm;
      }
      if (log.date >= BIBLE_CHALLENGE_START && log.date <= BIBLE_CHALLENGE_END) {
        challengeSM += sm;
        challengeChapters += ch;
        activeChallengeDates.add(log.date);
      }
      if (log.book && Array.isArray(log.chapterNumbers)) {
        if (!bookChapterMap[log.book]) bookChapterMap[log.book] = new Set();
        log.chapterNumbers.forEach(num => bookChapterMap[log.book].add(Number(num)));
      }
    });

    const progressPercent = Math.min(100, Math.round((challengeSM / BIBLE_GOAL_SM) * 100));

    let tier = 'The Seeker';
    if (allTimeSM >= 300) tier = 'The Workman (2 Tim. 2:15)';
    else if (allTimeSM >= 150) tier = 'The Berean';
    else if (allTimeSM >= 50) tier = 'The Disciple';

    const booksStudiedSummary = Object.entries(bookChapterMap)
      .map(([book, chSet]) => {
        const meta = BIBLE_BOOKS.find(b => b.name === book);
        const totalInBook = meta ? meta.chapters : chSet.size;
        const sortedChs = [...chSet].sort((a, b) => a - b);
        return {
          book,
          coveredCount: sortedChs.length,
          totalInBook,
          formattedChapters: formatChapterRanges(sortedChs),
          percent: Math.min(100, Math.round((sortedChs.length / totalInBook) * 100))
        };
      })
      .sort((a, b) => b.coveredCount - a.coveredCount);

    return {
      todaySM,
      challengeSM,
      challengeChapters,
      allTimeSM,
      progressPercent,
      activeChallengeDates,
      booksStudiedSummary,
      totalEntries: userBibleLogs.length,
      tier
    };
  }, [userBibleLogs]);

  // Aggregate Prayer Leaderboards (Untouched)
  const { leaderboards, totalSubscribers } = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    const now = new Date();
    
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(now.getDate() - 30);
    thirtyDaysAgo.setHours(0, 0, 0, 0);

    const mapAllTime = {};
    const mapDaily = {};
    const mapWeekly = {};
    const map30Days = {};
    const subscriberSet = new Set();

    if (user?.uid) subscriberSet.add(user.uid);

    communityLogs.forEach(log => {
      const logDateObj = new Date(log.date);
      const hrs = Number(log.duration) || 0;
      const uid = log.userId || 'anon';
      const uName = log.userName || 'Prayer Warrior';

      if (uid && uid !== 'anon') subscriberSet.add(uid);

      if (!mapAllTime[uid]) mapAllTime[uid] = { id: uid, name: uName, value: 0 };
      mapAllTime[uid].value += hrs;

      if (log.date === todayStr) {
        if (!mapDaily[uid]) mapDaily[uid] = { id: uid, name: uName, value: 0 };
        mapDaily[uid].value += hrs;
      }
      if (logDateObj >= startOfWeek) {
        if (!mapWeekly[uid]) mapWeekly[uid] = { id: uid, name: uName, value: 0 };
        mapWeekly[uid].value += hrs;
      }
      if (logDateObj >= thirtyDaysAgo) {
        if (!map30Days[uid]) map30Days[uid] = { id: uid, name: uName, value: 0 };
        map30Days[uid].value += hrs;
      }
    });

    return {
      leaderboards: {
        alltime: Object.values(mapAllTime).sort((a, b) => b.value - a.value).slice(0, 10),
        daily: Object.values(mapDaily).sort((a, b) => b.value - a.value).slice(0, 10),
        weekly: Object.values(mapWeekly).sort((a, b) => b.value - a.value).slice(0, 10),
        '30days': Object.values(map30Days).sort((a, b) => b.value - a.value).slice(0, 10),
      },
      totalSubscribers: subscriberSet.size
    };
  }, [communityLogs, user]);

  // Aggregate Bible Study Mileage Leaderboards
  const { bibleLeaderboards, totalBibleStudents } = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const mapAllTime = {};
    const mapDaily = {};
    const mapWeekly = {};
    const map30Days = {};
    const studentSet = new Set();

    if (user?.uid) studentSet.add(user.uid);

    communityBibleLogs.forEach(log => {
      const logDateObj = new Date(log.date);
      const sm = Number(log.scriptureMiles) || 0;
      const uid = log.userId || 'anon';
      const uName = log.userName || 'Berean Student';

      if (uid && uid !== 'anon') studentSet.add(uid);

      if (!mapAllTime[uid]) mapAllTime[uid] = { id: uid, name: uName, value: 0 };
      mapAllTime[uid].value += sm;

      if (log.date === todayStr) {
        if (!mapDaily[uid]) mapDaily[uid] = { id: uid, name: uName, value: 0 };
        mapDaily[uid].value += sm;
      }
      if (logDateObj >= startOfWeek) {
        if (!mapWeekly[uid]) mapWeekly[uid] = { id: uid, name: uName, value: 0 };
        mapWeekly[uid].value += sm;
      }
      if (log.date >= BIBLE_CHALLENGE_START && log.date <= BIBLE_CHALLENGE_END) {
        if (!map30Days[uid]) map30Days[uid] = { id: uid, name: uName, value: 0 };
        map30Days[uid].value += sm;
      }
    });

    return {
      bibleLeaderboards: {
        alltime: Object.values(mapAllTime).sort((a, b) => b.value - a.value).slice(0, 10),
        daily: Object.values(mapDaily).sort((a, b) => b.value - a.value).slice(0, 10),
        weekly: Object.values(mapWeekly).sort((a, b) => b.value - a.value).slice(0, 10),
        '30days': Object.values(map30Days).sort((a, b) => b.value - a.value).slice(0, 10),
      },
      totalBibleStudents: studentSet.size
    };
  }, [communityBibleLogs, user]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white">
        <Sparkles className="w-12 h-12 text-amber-400 animate-spin mb-4" />
        <p className="text-slate-400 font-medium">Entering Sanctuary...</p>
      </div>
    );
  }

  // --- UNAUTHENTICATED VIEW ---
  if (!user) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'} flex items-center justify-center p-4 transition-colors duration-300`}>
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-purple-600 shadow-lg shadow-purple-500/20 mb-4">
              <Flame className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-amber-200 via-amber-400 to-purple-400 bg-clip-text text-transparent">
              PDM Spiritual Mileage
            </h1>
            <p className="text-sm text-slate-400 mt-2">
              Prayer Endurance, 30-Day Bible Study Mileage & Fellowship Forum.
            </p>
          </div>

          <div className={`p-8 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-slate-800 shadow-2xl shadow-purple-950/40' : 'bg-white border-slate-200 shadow-xl'}`}>
            <div className="flex bg-slate-800/50 p-1 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => { setAuthMode('login'); setAuthError(''); setAuthSuccess(''); }}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${authMode === 'login' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setAuthMode('signup'); setAuthError(''); setAuthSuccess(''); }}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${authMode === 'signup' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
              >
                Sign Up
              </button>
            </div>

            {authError && (
              <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                <Info className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            {authSuccess && (
              <div className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{authSuccess}</span>
              </div>
            )}

            {authMode === 'forgot' ? (
              <form onSubmit={handlePasswordReset} className="space-y-4">
                <p className="text-xs text-slate-400 mb-2">
                  Enter your registered email address below and we will send you a password reset link.
                </p>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="devotee@sanctuary.org"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm outline-none transition"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={isSendingReset}
                  className="w-full py-3 mt-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/25 transition disabled:opacity-50"
                >
                  {isSendingReset ? 'Sending Reset Email...' : 'Send Reset Email'}
                </button>
                <div className="text-center mt-3">
                  <button
                    type="button"
                    onClick={() => { setAuthMode('login'); setAuthError(''); setAuthSuccess(''); }}
                    className="text-xs text-amber-400 hover:underline"
                  >
                    Back to Sign In
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authMode === 'signup' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Full Name</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Sister Grace Ogundipe"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm outline-none transition"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="devotee@sanctuary.org"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-semibold text-slate-400">Password</label>
                    {authMode === 'login' && (
                      <button
                        type="button"
                        onClick={() => { setAuthMode('forgot'); setAuthError(''); setAuthSuccess(''); }}
                        className="text-[11px] text-amber-400 hover:underline"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-sm outline-none transition"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 mt-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/25 transition active:scale-[0.98]"
                >
                  {authMode === 'signup' ? 'Create Account' : 'Sign In'}
                </button>
              </form>
            )}
          </div>
          
          <div className="mt-6 text-center text-xs text-slate-500">
            Track Prayer Hours, Choose Bible Chapters & Discuss Together.
          </div>
        </div>
      </div>
    );
  }

  // --- AUTHENTICATED MAIN APPLICATION ---
  return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'} transition-colors duration-300 pb-16`}>
      
      {/* Top Navbar */}
      <header className={`sticky top-0 z-40 border-b ${darkMode ? 'bg-slate-900/80 border-slate-800 backdrop-blur-md' : 'bg-white/80 border-slate-200 backdrop-blur-md'}`}>
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-md ${isBibleMode ? 'bg-gradient-to-tr from-emerald-500 to-teal-600 shadow-emerald-500/20' : 'bg-gradient-to-tr from-amber-500 to-purple-600 shadow-amber-500/20'}`}>
              {isBibleMode ? <BookOpen className="w-5 h-5 text-white" /> : <Flame className="w-6 h-6 text-white" />}
            </div>
            <div>
              <h1 className={`font-bold text-base leading-tight bg-clip-text text-transparent ${isBibleMode ? 'bg-gradient-to-r from-emerald-300 to-teal-400' : 'bg-gradient-to-r from-amber-300 to-amber-500'}`}>
                {isBibleMode ? 'PDM Bible Study Mileage' : 'PDM Prayer Mileage Tracker'}
              </h1>
              <p className="text-[11px] text-slate-400">
                {isBibleMode
                  ? '30-Day Challenge • Dec 1 – Dec 30, 2026'
                  : `30-Day Spiritual Endurance • coming next : Bible Study Milage (${daysUntilDec1}d)`}
              </p>
            </div>
          </div>

          {/* Primary Module Toggle (Prayer Mileage hidden when Bible Study is active) */}
          <div className={`flex p-1 rounded-xl border ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
            <button
              type="button"
              disabled={!isBibleStudyUnlocked}
              title={isBibleStudyUnlocked ? '30-Day Bible Study Mileage' : `coming next : Bible Study Milage (${daysUntilDec1}d left until Dec 1, 2026)`}
              onClick={() => {
                if (!isBibleStudyUnlocked) return;
                setTrackerMode('bible');
                setLogError('');
                setLogSuccess('');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                !isBibleStudyUnlocked
                  ? 'opacity-60 cursor-not-allowed text-slate-400 bg-slate-900/70 border border-slate-800/80'
                  : isBibleMode
                    ? 'bg-emerald-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              {isBibleStudyUnlocked ? (
                <span>30-Day Bible Study</span>
              ) : (
                <span className="whitespace-nowrap">
                  coming next : Bible Study Milage ({daysUntilDec1}d)
                </span>
              )}
            </button>

            {!isBibleMode && (
              <button
                type="button"
                onClick={() => { setTrackerMode('prayer'); setLogError(''); setLogSuccess(''); }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition bg-amber-500 text-slate-950 shadow"
              >
                <Flame className="w-3.5 h-3.5" />
                <span>Prayer Mileage</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl border transition ${darkMode ? 'border-slate-800 bg-slate-800/50 hover:bg-slate-800' : 'border-slate-200 bg-slate-100 hover:bg-slate-200'}`}
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border ${darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-100'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${isBibleMode ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-400' : 'bg-amber-500/20 border border-amber-500/40 text-amber-400'}`}>
                {user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
              </div>
              <span className="text-xs font-semibold max-w-[120px] truncate">
                {user.displayName || 'Devotee'}
              </span>
            </div>

            <button
              onClick={handleSignOut}
              className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 transition"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 pt-6 space-y-6">

        {/* Dec 1 – Dec 30, 2026 Challenge Banner (Shown in Bible Study Mode) */}
        {isBibleMode && (
          <div className={`p-5 rounded-3xl border flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${darkMode ? 'bg-gradient-to-r from-emerald-950/60 via-slate-900 to-teal-950/50 border-emerald-500/30' : 'bg-emerald-50 border-emerald-200'}`}>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {challengeContext.status === 'upcoming'
                    ? `Starts Dec 1, 2026 • In ${challengeContext.daysUntilStart} Day(s)`
                    : challengeContext.status === 'active'
                      ? `Live Challenge • Day ${challengeContext.currentDay.day} of 30 (${challengeContext.currentDay.label})`
                      : 'Dec 1–30, 2026 Challenge Cohort'}
                </span>
                <span className="text-xs font-semibold text-teal-400 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" /> Rank: {userBibleStats.tier}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold">
                30-Day Custom Bible Study Mileage (Dec 1 – Dec 30, 2026)
              </h2>
              <p className="text-xs text-slate-400">
                Choose any Bible book and select the exact chapters you cover each day to build Scripture Miles.
              </p>
            </div>

            <button
              onClick={() => {
                setBibleDate(challengeContext.status === 'active' ? todayIso : BIBLE_CHALLENGE_START);
                setActiveTab('log');
              }}
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition shrink-0 self-start lg:self-center"
            >
              + Choose & Log Chapters
            </button>
          </div>
        )}
        
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition shrink-0 ${activeTab === 'dashboard' ? (isBibleMode ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20') : darkMode ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'}`}
          >
            <Trophy className="w-4 h-4" />
            {isBibleMode ? 'Bible Dashboard & Leaderboard' : 'Leaderboards & Dashboard'}
          </button>

          <button
            onClick={() => setActiveTab('log')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition shrink-0 ${activeTab === 'log' ? (isBibleMode ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20') : darkMode ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'}`}
          >
            <Plus className="w-4 h-4" />
            {isBibleMode ? 'Log Daily Chapters' : 'Log Prayer Hours'}
          </button>

          <button
            onClick={() => setActiveTab('challenge')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition shrink-0 ${activeTab === 'challenge' ? (isBibleMode ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20') : darkMode ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'}`}
          >
            <Calendar className="w-4 h-4" />
            {isBibleMode ? '30-Day Tracker & Books Covered' : '30-Day Mileage Status'}
          </button>

          <button
            onClick={() => setActiveTab('forum')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition shrink-0 ${activeTab === 'forum' ? (isBibleMode ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20') : darkMode ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'}`}
          >
            <MessageSquare className="w-4 h-4" />
            Discussion Forum ({discussionPosts.length})
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition shrink-0 ${activeTab === 'history' ? (isBibleMode ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20') : darkMode ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'}`}
          >
            <BookmarkCheck className="w-4 h-4" />
            {isBibleMode ? `My Study Logs (${userBibleStats.totalEntries})` : `My Prayer Logs (${userStats.totalEntries})`}
          </button>
        </div>

        {/* =====================================================================
            VIEW 1: LOGGING VIEW (CUSTOM BIBLE CHAPTERS OR PRAYER HOURS)
           ===================================================================== */}
        {activeTab === 'log' && (
          isBibleMode ? (
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`p-6 rounded-3xl border h-fit ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-md'}`}>
                <div className="flex items-center gap-2 mb-4 text-emerald-400 font-bold text-sm">
                  <Compass className="w-4 h-4" />
                  <span>Scripture Miles Guide</span>
                </div>
                <ul className="space-y-3 text-xs text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span><strong>Your Choice of Chapters:</strong> Pick any Old or New Testament book and select the exact chapters you read today.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span><strong>1 SM / Chapter:</strong> Every selected chapter covered earns 1 Scripture Mile.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span><strong>+2 SM Journaling:</strong> Add a 1-sentence takeaway & action step.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span><strong>+2 SM / Verse & +5 SM Deep Dive:</strong> Bonus miles for memorization and cross-reference study.</span>
                  </li>
                </ul>
              </div>

              <div className={`md:col-span-2 p-6 sm:p-8 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-slate-800 shadow-xl' : 'bg-white border-slate-200 shadow-md'}`}>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-xl font-bold flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-emerald-400" />
                      Choose & Log Bible Chapters
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Select your Bible book, pick the chapters covered today, and submit your mileage.
                    </p>
                  </div>
                  <div className="px-3.5 py-2 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-extrabold">
                    +{calculatedScriptureMiles} Scripture Miles
                  </div>
                </div>

                {logError && (
                  <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                    <Info className="w-4 h-4 shrink-0" />
                    <span>{logError}</span>
                  </div>
                )}

                {logSuccess && (
                  <div className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{logSuccess}</span>
                  </div>
                )}

                <form onSubmit={handleBibleLogSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Testament Filter</label>
                      <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
                        {['ALL', 'OT', 'NT'].map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => handleTestamentChange(t)}
                            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition ${testamentFilter === t ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Bible Book ({activeBookObj.chapters} ch)</label>
                      <select
                        value={selectedBook}
                        onChange={(e) => handleBookChange(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-sm outline-none transition text-white font-semibold"
                      >
                        {filteredBooks.map((book) => (
                          <option key={book.name} value={book.name}>
                            {book.name} ({book.chapters} ch)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Date Covered</label>
                      <input
                        type="date"
                        value={bibleDate}
                        onChange={(e) => setBibleDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-sm outline-none transition text-white"
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                        <CheckSquare className="w-4 h-4 text-emerald-400" />
                        Select Chapters Covered in {selectedBook}:
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedChapters(Array.from({ length: activeBookObj.chapters }, (_, i) => i + 1))}
                          className="text-[11px] font-semibold text-emerald-400 hover:underline"
                        >
                          Select All ({activeBookObj.chapters})
                        </button>
                        <span className="text-slate-600">|</span>
                        <button
                          type="button"
                          onClick={() => setSelectedChapters([])}
                          className="text-[11px] font-semibold text-slate-400 hover:text-white"
                        >
                          Clear
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-slate-400">Quick range:</span>
                      <input
                        type="number"
                        min={1}
                        max={activeBookObj.chapters}
                        value={rangeFrom}
                        onChange={(e) => setRangeFrom(e.target.value)}
                        className="w-16 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-center text-white font-bold outline-none focus:border-emerald-500"
                      />
                      <span className="text-slate-400">to</span>
                      <input
                        type="number"
                        min={1}
                        max={activeBookObj.chapters}
                        value={rangeTo}
                        onChange={(e) => setRangeTo(e.target.value)}
                        className="w-16 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-center text-white font-bold outline-none focus:border-emerald-500"
                      />
                      <button
                        type="button"
                        onClick={applyChapterRange}
                        className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold hover:bg-emerald-500/30 transition"
                      >
                        Apply Range
                      </button>
                    </div>

                    <div className="max-h-44 overflow-y-auto pr-1 grid grid-cols-6 sm:grid-cols-10 gap-1.5 pt-1">
                      {Array.from({ length: activeBookObj.chapters }, (_, idx) => {
                        const chNum = idx + 1;
                        const isSelected = selectedChapters.includes(chNum);
                        return (
                          <button
                            key={chNum}
                            type="button"
                            onClick={() => toggleChapter(chNum)}
                            className={`py-1.5 rounded-lg text-xs font-bold transition ${
                              isSelected
                                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white'
                            }`}
                          >
                            {chNum}
                          </button>
                        );
                      })}
                    </div>

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-emerald-400 font-bold">
                        {selectedChapters.length > 0
                          ? `Selected: ${selectedBook} ${formatChapterRanges(selectedChapters)}`
                          : 'No chapters selected yet'}
                      </span>
                      <span className="text-slate-400 font-semibold">
                        {selectedChapters.length} chapter(s) = {selectedChapters.length} SM
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <label className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition ${didJournal ? 'border-emerald-500/50 bg-emerald-500/10' : 'border-slate-800 bg-slate-950'}`}>
                      <div>
                        <span className="text-xs font-bold block text-white">Daily Journal</span>
                        <span className="text-[10px] text-slate-400">Summary + action</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-extrabold text-emerald-400">+2</span>
                        <input
                          type="checkbox"
                          checked={didJournal}
                          onChange={(e) => setDidJournal(e.target.checked)}
                          className="w-4 h-4 accent-emerald-500"
                        />
                      </div>
                    </label>

                    <label className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition ${didDeepDive ? 'border-teal-500/50 bg-teal-500/10' : 'border-slate-800 bg-slate-950'}`}>
                      <div>
                        <span className="text-xs font-bold block text-white">Deep Dive</span>
                        <span className="text-[10px] text-slate-400">30-min word study</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-extrabold text-teal-400">+5</span>
                        <input
                          type="checkbox"
                          checked={didDeepDive}
                          onChange={(e) => setDidDeepDive(e.target.checked)}
                          className="w-4 h-4 accent-teal-500"
                        />
                      </div>
                    </label>

                    <div className="p-3 rounded-xl border border-slate-800 bg-slate-950 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold block text-white">Memory Verses</span>
                        <span className="text-[10px] text-slate-400">+2 SM per verse</span>
                      </div>
                      <input
                        type="number"
                        min={0}
                        max={20}
                        value={versesMemorized}
                        onChange={(e) => setVersesMemorized(e.target.value)}
                        className="w-14 px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-center text-xs font-bold text-white outline-none focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">
                      1-Sentence Takeaway / Revelation {didJournal && <span className="text-emerald-400">*</span>}
                    </label>
                    <textarea
                      rows={2}
                      value={bibleTakeaway}
                      onChange={(e) => setBibleTakeaway(e.target.value)}
                      placeholder="What key truth stood out from the chapters you covered today?"
                      className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-sm outline-none transition resize-none text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Obedience / Action Step (Optional)</label>
                    <input
                      type="text"
                      value={bibleActionStep}
                      onChange={(e) => setBibleActionStep(e.target.value)}
                      placeholder="One concrete way you will practice what you studied today..."
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-sm outline-none transition text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingLog}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/25 transition disabled:opacity-50"
                  >
                    {isSubmittingLog
                      ? 'Recording Chapters Covered...'
                      : `+ Log ${selectedChapters.length} Chapter(s) (+${calculatedScriptureMiles} SM)`}
                  </button>
                </form>
              </div>
            </div>
          ) : (
            /* ORIGINAL PRAYER MILEAGE LOG VIEW (UNTOUCHED) */
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`p-6 rounded-3xl border h-fit ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-md'}`}>
                <div className="flex items-center gap-2 mb-4 text-amber-400 font-bold text-sm">
                  <Sparkles className="w-4 h-4" />
                  <span>Sanctuary Guidelines</span>
                </div>
                <ul className="space-y-3 text-xs text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>Log your personal prayer time daily with accurate hours and minutes.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>Each entry must be at least 30 minutes and maximum 3 hours.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>Aim for the 60-hour target over the 30-day spiritual endurance cycle.</span>
                  </li>
                </ul>
              </div>

              <div className={`md:col-span-2 p-8 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-slate-800 shadow-xl' : 'bg-white border-slate-200 shadow-md'}`}>
                <div className="mb-6">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Clock className="w-5 h-5 text-amber-400" />
                    Record Prayer Mileage
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Specify your exact hours and minutes of devotion. Minimum 30 minutes, maximum 3 hours daily.
                  </p>
                </div>

                {logError && (
                  <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                    <Info className="w-4 h-4 shrink-0" />
                    <span>{logError}</span>
                  </div>
                )}

                {logSuccess && (
                  <div className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{logSuccess}</span>
                  </div>
                )}

                <form onSubmit={handleLogSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Prayer Duration (Exact Time)</label>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="block text-[11px] text-slate-500 mb-1">Hours (0 - 3)</span>
                        <input
                          type="number"
                          min={0}
                          max={3}
                          value={logHours}
                          onChange={(e) => setLogHours(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 text-sm outline-none transition text-white font-bold"
                        />
                      </div>

                      <div>
                        <span className="block text-[11px] text-slate-500 mb-1">Minutes (0 - 59)</span>
                        <input
                          type="number"
                          min={0}
                          max={59}
                          value={logMinutes}
                          onChange={(e) => setLogMinutes(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 text-sm outline-none transition text-white font-bold"
                        />
                      </div>
                    </div>
                    <div className="mt-2 text-xs text-amber-400 font-medium">
                      Total: {parseInt(logHours || 0)} hr(s) {parseInt(logMinutes || 0)} min(s)
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Prayer Category</label>
                      <select
                        value={prayerCategory}
                        onChange={(e) => setPrayerCategory(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 text-sm outline-none transition"
                      >
                        <option value="Personal Prayer">Personal Prayer</option>
                        <option value="Intercession">Intercession</option>
                        <option value="Healing & Deliverance">Healing & Deliverance</option>
                        <option value="Missions & Evangelism">Missions & Evangelism </option>
                        <option value="Families">Families</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Date</label>
                      <input
                        type="date"
                        value={logDate}
                        onChange={(e) => setLogDate(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 text-sm outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Reflection / Notes (Optional)</label>
                    <textarea
                      rows={3}
                      value={reflection}
                      onChange={(e) => setReflection(e.target.value)}
                      placeholder="What scriptures or burdens did you carry in prayer today?"
                      className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 text-sm outline-none transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingLog}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/25 transition disabled:opacity-50"
                  >
                    {isSubmittingLog ? 'Recording Session...' : '+ Submit Prayer Log'}
                  </button>
                </form>
              </div>
            </div>
          )
        )}

        {/* =====================================================================
            VIEW 2: DASHBOARD & LEADERBOARDS
           ===================================================================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">
                    {isBibleMode ? 'Bible Cohort Members' : 'Total Subscribers'}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl font-extrabold text-purple-400">
                    {isBibleMode ? totalBibleStudents : totalSubscribers}
                  </span>
                  <span className="text-xs text-slate-400 ml-1.5 font-medium">
                    {isBibleMode ? 'bereans' : 'warriors'}
                  </span>
                </div>
              </div>

              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">
                    {isBibleMode ? "Today's Scripture Miles" : "Today's Mileage"}
                  </span>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isBibleMode ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' : 'bg-amber-500/10 border border-amber-500/20 text-amber-400'}`}>
                    {isBibleMode ? <BookOpen className="w-4 h-4" /> : <Flame className="w-4 h-4" />}
                  </div>
                </div>
                <div className="mt-3">
                  <span className={`text-2xl font-extrabold ${isBibleMode ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {isBibleMode ? userBibleStats.todaySM : userStats.todayHours.toFixed(1)}
                  </span>
                  <span className="text-xs text-slate-400 ml-1.5 font-medium">
                    {isBibleMode ? 'SM earned' : 'hrs logged'}
                  </span>
                </div>
              </div>

              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">
                    {isBibleMode ? 'Dec 1–30 Cumulative' : '30-Day Cumulative'}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl font-extrabold text-teal-400">
                    {isBibleMode ? userBibleStats.challengeSM : userStats.total30DayHours.toFixed(1)}
                  </span>
                  <span className="text-xs text-slate-400 ml-1.5 font-medium">
                    {isBibleMode ? `/ ${BIBLE_GOAL_SM} SM target` : '/ 60 hrs target'}
                  </span>
                </div>
              </div>

              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">
                    {isBibleMode ? 'Chapters Covered (Dec 1–30)' : 'Goal Progress'}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl font-extrabold text-blue-400">
                    {isBibleMode ? userBibleStats.challengeChapters : `${userStats.progressPercent}%`}
                  </span>
                  <span className="text-xs text-slate-400 ml-1.5 font-medium">
                    {isBibleMode ? `chapters (${userBibleStats.activeChallengeDates.size}/30 days)` : 'completed'}
                  </span>
                </div>
              </div>
            </div>

            <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Trophy className={`w-5 h-5 ${isBibleMode ? 'text-emerald-400' : 'text-amber-400'}`} />
                    {isBibleMode ? 'Top Bereans (Bible Study Mileage)' : 'Top Prayer Warriors'}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {isBibleMode
                      ? 'Recognizing members logging daily Bible chapters and Scripture Miles (Dec 1–30, 2026).'
                      : 'Recognizing dedicated prayer mileage rankings across all members.'}
                  </p>
                </div>

                <div className="flex bg-slate-800/60 p-1 rounded-xl self-start sm:self-auto border border-slate-700/50 flex-wrap gap-1">
                  <button
                    onClick={() => setLeaderboardTab('alltime')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${leaderboardTab === 'alltime' ? (isBibleMode ? 'bg-emerald-500 text-slate-950 shadow' : 'bg-amber-500 text-slate-950 shadow') : 'text-slate-400 hover:text-white'}`}
                  >
                    All Total
                  </button>
                  <button
                    onClick={() => setLeaderboardTab('daily')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${leaderboardTab === 'daily' ? (isBibleMode ? 'bg-emerald-500 text-slate-950 shadow' : 'bg-amber-500 text-slate-950 shadow') : 'text-slate-400 hover:text-white'}`}
                  >
                    Daily
                  </button>
                  <button
                    onClick={() => setLeaderboardTab('weekly')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${leaderboardTab === 'weekly' ? (isBibleMode ? 'bg-emerald-500 text-slate-950 shadow' : 'bg-amber-500 text-slate-950 shadow') : 'text-slate-400 hover:text-white'}`}
                  >
                    Weekly
                  </button>
                  <button
                    onClick={() => setLeaderboardTab('30days')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${leaderboardTab === '30days' ? (isBibleMode ? 'bg-emerald-500 text-slate-950 shadow' : 'bg-amber-500 text-slate-950 shadow') : 'text-slate-400 hover:text-white'}`}
                  >
                    {isBibleMode ? 'Dec 1–30' : '30-Day'}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {(isBibleMode ? bibleLeaderboards[leaderboardTab] : leaderboards[leaderboardTab]).length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500">
                    {isBibleMode
                      ? 'No Scripture Miles logged for this period yet. Choose your Bible chapters to get started!'
                      : 'No active records found for this period yet. Switch to "All Total" to view total member mileage!'}
                  </div>
                ) : (
                  (isBibleMode ? bibleLeaderboards[leaderboardTab] : leaderboards[leaderboardTab]).map((item, index) => {
                    const rank = index + 1;
                    return (
                      <div key={item.id} className={`flex items-center justify-between p-3.5 rounded-2xl border ${item.id === user.uid ? (isBibleMode ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-amber-500/50 bg-amber-500/5') : darkMode ? 'border-slate-800 bg-slate-950/40' : 'border-slate-100 bg-slate-50'}`}>
                        <div className="flex items-center gap-3">
                          <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold ${rank === 1 ? (isBibleMode ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500 text-slate-950') : rank === 2 ? 'bg-slate-300 text-slate-950' : rank === 3 ? 'bg-amber-700 text-white' : 'bg-slate-800 text-slate-400'}`}>
                            {rank}
                          </span>
                          <span className="text-xs font-semibold">{item.name}</span>
                        </div>
                        <span className={`text-xs font-bold ${isBibleMode ? 'text-emerald-400' : 'text-amber-400'}`}>
                          {isBibleMode ? `${item.value} SM` : `${item.value.toFixed(1)} hrs`}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            VIEW 3: 30-DAY CHALLENGE CALENDAR & BOOKS COVERED
           ===================================================================== */}
        {activeTab === 'challenge' && (
          isBibleMode ? (
            <div className="space-y-6">
              <div className={`p-6 sm:p-8 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'} space-y-6`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-emerald-400" />
                      30-Day Consistency Calendar (Dec 1 – Dec 30, 2026)
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                      Target: {BIBLE_GOAL_SM} Scripture Miles • Active Days Logged: {userBibleStats.activeChallengeDates.size} / 30 days
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-extrabold text-emerald-400">{userBibleStats.challengeSM} / {BIBLE_GOAL_SM} SM</span>
                    <span className="block text-[11px] text-slate-400">{userBibleStats.progressPercent}% of 30-Day Goal</span>
                  </div>
                </div>

                <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-500" style={{ width: `${userBibleStats.progressPercent}%` }}></div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-6 gap-2.5 pt-2">
                  {CHALLENGE_DAYS.map((item) => {
                    const isLogged = userBibleStats.activeChallengeDates.has(item.date);
                    const isToday = item.date === todayIso;
                    return (
                      <button
                        key={item.day}
                        type="button"
                        onClick={() => {
                          setBibleDate(item.date);
                          setActiveTab('log');
                        }}
                        className={`p-3 rounded-2xl border text-left transition flex flex-col justify-between gap-2 ${
                          isLogged
                            ? 'border-emerald-500/50 bg-emerald-500/15'
                            : isToday
                              ? 'border-teal-400 bg-teal-500/10'
                              : darkMode
                                ? 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                                : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-white">Day {item.day}</span>
                          {isLogged && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                        </div>
                        <span className="text-[11px] text-slate-400">{item.label}</span>
                        <span className={`text-[10px] font-bold ${isLogged ? 'text-emerald-400' : 'text-teal-400'}`}>
                          {isLogged ? 'Logged ✓' : '+ Log Chapters'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={`p-6 sm:p-8 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <h3 className="text-lg font-bold flex items-center gap-2 mb-1">
                  <BookOpen className="w-5 h-5 text-teal-400" />
                  Bible Books & Chapters Covered
                </h3>
                <p className="text-xs text-slate-400 mb-5">
                  Automatic tracker showing every book and specific chapter range you have logged.
                </p>

                {userBibleStats.booksStudiedSummary.length === 0 ? (
                  <p className="text-xs text-slate-500 py-6 text-center">
                    No chapters covered yet. Click "Log Daily Chapters" to choose a book and record your progress!
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {userBibleStats.booksStudiedSummary.map((item) => (
                      <div key={item.book} className={`p-4 rounded-2xl border ${darkMode ? 'border-slate-800 bg-slate-950/60' : 'border-slate-200 bg-slate-50'}`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-sm">{item.book}</span>
                          <span className="text-xs font-extrabold text-emerald-400">
                            {item.coveredCount}/{item.totalInBook} ch ({item.percent}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden my-2">
                          <div className="bg-emerald-500 h-full" style={{ width: `${item.percent}%` }}></div>
                        </div>
                        <p className="text-[11px] text-slate-400">
                          Chapters: <span className="text-slate-200 font-medium">{item.formattedChapters}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* ORIGINAL PRAYER 30-DAY STATUS (UNTOUCHED) */
            <div className={`p-8 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'} max-w-3xl mx-auto`}>
              <h2 className="text-xl font-bold flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                30-Day Spiritual Endurance Status
              </h2>
              <p className="text-xs text-slate-400 mb-6">Target: 60 cumulative hours across 30 days.</p>
              
              <div className="space-y-4">
                <div className="flex justify-between text-xs font-semibold">
                  <span>Progress: {userStats.total30DayHours.toFixed(1)} hrs</span>
                  <span>{userStats.progressPercent}%</span>
                </div>
                <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full transition-all duration-500" style={{ width: `${userStats.progressPercent}%` }}></div>
                </div>
              </div>
            </div>
          )
        )}

        {/* =====================================================================
            VIEW 4: COMMUNITY DISCUSSION FORUM & COMMENTS
           ===================================================================== */}
        {activeTab === 'forum' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column: Create New Discussion Post */}
            <div className={`p-6 rounded-3xl border h-fit ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <h2 className="text-lg font-bold flex items-center gap-2 mb-1">
                <MessageSquare className={`w-5 h-5 ${isBibleMode ? 'text-emerald-400' : 'text-amber-400'}`} />
                Start a Discussion
              </h2>
              <p className="text-xs text-slate-400 mb-4">
                Share a scripture revelation, prayer request, or encouragement with the community.
              </p>

              {postError && (
                <div className="mb-3 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>{postError}</span>
                </div>
              )}

              {postSuccess && (
                <div className="mb-3 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{postSuccess}</span>
                </div>
              )}

              <form onSubmit={handleCreatePost} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Topic Category</label>
                  <select
                    value={postCategory}
                    onChange={(e) => setPostCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs font-semibold outline-none transition text-white"
                  >
                    {FORUM_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Scripture / Mileage Tag (Optional)</label>
                  <input
                    type="text"
                    value={postPassageTag}
                    onChange={(e) => setPostPassageTag(e.target.value)}
                    placeholder="e.g. John 3:16 or Day 1 • Matthew 5"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs outline-none transition text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Your Thought or Question</label>
                  <textarea
                    rows={4}
                    value={postContent}
                    onChange={(e) => setPostContent(e.target.value)}
                    placeholder="What spoke to you today, or how can others pray with you?"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs outline-none transition resize-none text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isPostingDiscussion}
                  className={`w-full py-3 rounded-xl font-bold text-xs shadow-lg transition flex items-center justify-center gap-2 disabled:opacity-50 ${
                    isBibleMode
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20'
                      : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isPostingDiscussion ? 'Publishing...' : 'Post to Forum'}</span>
                </button>
              </form>
            </div>

            {/* Right Column: Filter Bar + Threads + Comment Replies */}
            <div className="lg:col-span-2 space-y-4">
              <div className={`p-4 rounded-3xl border space-y-3 ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                  <input
                    type="text"
                    value={forumSearch}
                    onChange={(e) => setForumSearch(e.target.value)}
                    placeholder="Search discussions, scriptures, members, or comments..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs outline-none transition text-white"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                  <button
                    type="button"
                    onClick={() => setForumCategoryFilter('ALL')}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold shrink-0 transition ${
                      forumCategoryFilter === 'ALL'
                        ? (isBibleMode ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500 text-slate-950')
                        : 'bg-slate-800/70 text-slate-400 hover:text-white'
                    }`}
                  >
                    All Topics
                  </button>
                  {FORUM_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setForumCategoryFilter(cat)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold shrink-0 transition ${
                        forumCategoryFilter === cat
                          ? (isBibleMode ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500 text-slate-950')
                          : 'bg-slate-800/70 text-slate-400 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {visiblePosts.length === 0 ? (
                <div className={`p-10 rounded-3xl border text-center text-xs text-slate-500 ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'}`}>
                  No discussions match your filter yet. Be the first to share a reflection or prayer point!
                </div>
              ) : (
                <div className="space-y-4">
                  {visiblePosts.map((post) => {
                    const replyCount = post.replies.length;
                    return (
                      <div key={post.id} className={`p-5 sm:p-6 rounded-3xl border space-y-4 ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                        {/* Post Header */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${isBibleMode ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>
                              {(post.authorName || 'B').charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <span className="text-xs font-bold block">{post.authorName || 'Believer'}</span>
                              <span className="text-[10px] text-slate-400">{formatTimeAgo(post.createdAt)}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {post.passageTag && (
                              <span className="px-2.5 py-1 rounded-lg bg-teal-500/15 border border-teal-500/30 text-teal-300 text-[10px] font-bold">
                                {post.passageTag}
                              </span>
                            )}
                            <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-[10px] font-semibold">
                              {post.category || 'General Encouragement'}
                            </span>
                          </div>
                        </div>

                        {/* Post Body */}
                        <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line text-slate-200">
                          {post.content}
                        </p>

                        {/* Comments / Replies Section */}
                        <div className="pt-3 border-t border-slate-800/80 space-y-3">
                          <div className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
                            <CornerDownRight className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Comments ({replyCount})</span>
                          </div>

                          {replyCount > 0 && (
                            <div className="space-y-2 pl-2 sm:pl-4 border-l-2 border-slate-800">
                              {post.replies.map((rep) => (
                                <div key={rep.id} className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80">
                                  <div className="flex items-center justify-between text-[11px] mb-1">
                                    <span className="font-bold text-emerald-400">{rep.authorName || 'Member'}</span>
                                    <span className="text-[10px] text-slate-500">{formatTimeAgo(rep.createdAt)}</span>
                                  </div>
                                  <p className="text-xs text-slate-300 leading-relaxed">{rep.content}</p>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Reply Input Form */}
                          <form onSubmit={(e) => handleAddReply(e, post.id)} className="flex items-center gap-2 pt-1">
                            <input
                              type="text"
                              value={replyDrafts[post.id] || ''}
                              onChange={(e) => setReplyDrafts(prev => ({ ...prev, [post.id]: e.target.value }))}
                              placeholder="Write a comment or encouragement..."
                              className="flex-1 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs outline-none transition text-white"
                            />
                            <button
                              type="submit"
                              disabled={submittingReplyId === post.id || !(replyDrafts[post.id] || '').trim()}
                              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition disabled:opacity-40 ${
                                isBibleMode
                                  ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                                  : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                              }`}
                            >
                              {submittingReplyId === post.id ? '...' : 'Reply'}
                            </button>
                          </form>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* =====================================================================
            VIEW 5: HISTORY / LOGS
           ===================================================================== */}
        {activeTab === 'history' && (
          isBibleMode ? (
            <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'} max-w-3xl mx-auto`}>
              <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                <BookmarkCheck className="w-5 h-5 text-emerald-400" />
                My Bible Study Mileage Logs
              </h2>
              <div className="space-y-3">
                {userBibleLogs.length === 0 ? (
                  <p className="text-xs text-slate-500 py-6 text-center">You haven't logged any Bible chapters yet.</p>
                ) : (
                  userBibleLogs.map((log) => (
                    <div key={log.id} className={`p-4 rounded-2xl border ${darkMode ? 'border-slate-800 bg-slate-950/50' : 'border-slate-200 bg-slate-50'}`}>
                      <div className="flex justify-between items-center text-xs font-semibold mb-1">
                        <span className="text-emerald-400">
                          {log.passage} {log.testament ? `(${log.testament})` : ''}
                        </span>
                        <span className="text-slate-400">{log.date}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span className="text-sm font-extrabold text-teal-400">+{log.scriptureMiles} SM</span>
                        <span className="text-[11px] text-slate-400">• {log.chapters} chapter(s)</span>
                        {log.didJournal && <span className="text-[11px] text-emerald-400">• Journaled</span>}
                        {log.versesMemorized > 0 && <span className="text-[11px] text-amber-400">• {log.versesMemorized} verse(s)</span>}
                        {log.didDeepDive && <span className="text-[11px] text-purple-400">• Deep Dive</span>}
                      </div>
                      {log.takeaway && <p className="text-xs text-slate-300 mt-2 italic">"{log.takeaway}"</p>}
                      {log.actionStep && <p className="text-[11px] text-emerald-300 mt-1">Action: {log.actionStep}</p>}
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : (
            /* ORIGINAL PRAYER LOG HISTORY (UNTOUCHED) */
            <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'} max-w-3xl mx-auto`}>
              <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-amber-400" />
                My Prayer Logs
              </h2>
              <div className="space-y-3">
                {userLogs.length === 0 ? (
                  <p className="text-xs text-slate-500 py-6 text-center">You haven't logged any prayer sessions yet.</p>
                ) : (
                  userLogs.map((log) => (
                    <div key={log.id} className={`p-4 rounded-2xl border ${darkMode ? 'border-slate-800 bg-slate-950/50' : 'border-slate-200 bg-slate-50'}`}>
                      <div className="flex justify-between items-center text-xs font-semibold mb-1">
                        <span className="text-amber-400">{log.category}</span>
                        <span className="text-slate-400">{log.date}</span>
                      </div>
                      <div className="text-sm font-bold">{log.displayDuration}</div>
                      {log.reflection && <p className="text-xs text-slate-300 mt-2 italic">"{log.reflection}"</p>}
                    </div>
                  ))
                )}
              </div>
            </div>
          )
        )}

      </main>
    </div>
  );
}