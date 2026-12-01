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
  CheckSquare,
  MessageSquare,
  Send,
  Search,
  CornerDownRight,
  Copy,
  Check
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

const PRAYER_CATEGORIES = [
  'Personal Prayer',
  'Intercession',
  'Healing & Deliverance',
  'Missions & Evangelism',
  'Families'
];

// --- 30-Day Challenge Window & Rules ---
const BIBLE_CHALLENGE_START = '2026-12-01';
const BIBLE_CHALLENGE_END = '2026-12-30';
const BIBLE_GOAL_SM = 150;
const PRAYER_GOAL_HOURS = 60;
const MIN_DAILY_CHAPTERS = 3;
const MAX_DAILY_CHAPTERS = 20;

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
  'Study & Pray Challenge',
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

function getLocalIsoDate(dateObj = new Date()) {
  const yr = dateObj.getFullYear();
  const mo = String(dateObj.getMonth() + 1).padStart(2, '0');
  const da = String(dateObj.getDate()).padStart(2, '0');
  return `${yr}-${mo}-${da}`;
}

export default function App() {
  const todayIso = useMemo(() => getLocalIsoDate(new Date()), []);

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

  // Main UI State
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'log' | 'challenge' | 'forum' | 'history'
  const [leaderboardTab, setLeaderboardTab] = useState('30days'); // 'alltime' | 'daily' | 'weekly' | '30days'
  const [historyFilter, setHistoryFilter] = useState('ALL'); // 'ALL' | 'BIBLE' | 'PRAYER'
  const [historySearch, setHistorySearch] = useState('');
  const [historyDateFilter, setHistoryDateFilter] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Prayer Logging Form State
  const [logHours, setLogHours] = useState(1);
  const [logMinutes, setLogMinutes] = useState(0);
  const [prayerCategory, setPrayerCategory] = useState('Personal Prayer');
  const [logDate, setLogDate] = useState(todayIso);
  const [reflection, setReflection] = useState('');
  const [prayerSuccess, setPrayerSuccess] = useState('');
  const [prayerError, setPrayerError] = useState('');
  const [isSubmittingPrayer, setIsSubmittingPrayer] = useState(false);

  // Bible Study Logging Form State (Min 3, Max 20 chapters/day)
  const [testamentFilter, setTestamentFilter] = useState('ALL'); // 'ALL' | 'OT' | 'NT'
  const [selectedBook, setSelectedBook] = useState('John');
  const [selectedChapters, setSelectedChapters] = useState([1, 2, 3]);
  const [rangeFrom, setRangeFrom] = useState(1);
  const [rangeTo, setRangeTo] = useState(3);
  const [didJournal, setDidJournal] = useState(true);
  const [versesMemorized, setVersesMemorized] = useState(0);
  const [didDeepDive, setDidDeepDive] = useState(false);
  const [bibleDate, setBibleDate] = useState(todayIso);
  const [bibleTakeaway, setBibleTakeaway] = useState('');
  const [bibleActionStep, setBibleActionStep] = useState('');
  const [bibleSuccess, setBibleSuccess] = useState('');
  const [bibleError, setBibleError] = useState('');
  const [isSubmittingBible, setIsSubmittingBible] = useState(false);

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
  const [replyDrafts, setReplyDrafts] = useState({});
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

  const chaptersAlreadyLoggedForSelectedDate = useMemo(() => {
    return userBibleLogs
      .filter(log => log.date === bibleDate)
      .reduce((sum, log) => sum + (Number(log.chapters) || 0), 0);
  }, [userBibleLogs, bibleDate]);

  const handleTestamentChange = (filter) => {
    setTestamentFilter(filter);
    const list = filter === 'ALL' ? BIBLE_BOOKS : BIBLE_BOOKS.filter(b => b.testament === filter);
    if (!list.some(b => b.name === selectedBook) && list.length > 0) {
      const firstBook = list[0];
      setSelectedBook(firstBook.name);
      const initialEnd = Math.min(MIN_DAILY_CHAPTERS, firstBook.chapters);
      setRangeFrom(1);
      setRangeTo(initialEnd);
      setSelectedChapters(Array.from({ length: initialEnd }, (_, i) => i + 1));
    }
  };

  const handleBookChange = (bookName) => {
    setSelectedBook(bookName);
    const book = BIBLE_BOOKS.find(b => b.name === bookName);
    const maxCh = book ? book.chapters : 1;
    const defaultEnd = Math.min(MIN_DAILY_CHAPTERS, maxCh);
    setRangeFrom(1);
    setRangeTo(defaultEnd);
    setSelectedChapters(Array.from({ length: defaultEnd }, (_, i) => i + 1));
    setBibleError('');
  };

  const toggleChapter = (chNum) => {
    setBibleError('');
    setSelectedChapters(prev => {
      if (prev.includes(chNum)) {
        return prev.filter(c => c !== chNum);
      }
      if (prev.length >= MAX_DAILY_CHAPTERS) {
        setBibleError(`Maximum limit is ${MAX_DAILY_CHAPTERS} chapters per day.`);
        return prev;
      }
      return [...prev, chNum].sort((a, b) => a - b);
    });
  };

  const applyChapterRange = () => {
    setBibleError('');
    const maxCh = activeBookObj.chapters;
    const start = Math.max(1, Math.min(maxCh, parseInt(rangeFrom, 10) || 1));
    let end = Math.max(start, Math.min(maxCh, parseInt(rangeTo, 10) || start));

    if (end - start + 1 > MAX_DAILY_CHAPTERS) {
      end = start + MAX_DAILY_CHAPTERS - 1;
      setBibleError(`Daily maximum is ${MAX_DAILY_CHAPTERS} chapters. Range capped at chapters ${start}–${end}.`);
    }

    setRangeFrom(start);
    setRangeTo(end);
    const rangeList = [];
    for (let i = start; i <= end; i++) {
      rangeList.push(i);
    }
    setSelectedChapters(rangeList);
  };

  const handleSelectMaxChapters = () => {
    setBibleError('');
    const limit = Math.min(activeBookObj.chapters, MAX_DAILY_CHAPTERS);
    setRangeFrom(1);
    setRangeTo(limit);
    setSelectedChapters(Array.from({ length: limit }, (_, i) => i + 1));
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

  // 2. Fetch Prayer Logs, Bible Study Logs & Discussion Posts from Firestore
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

  // Prayer Log Submission
  const handleLogSubmit = async (e) => {
    e.preventDefault();
    setPrayerError('');
    setPrayerSuccess('');

    const hrs = Math.max(0, Math.min(3, parseInt(logHours, 10) || 0));
    const mins = Math.max(0, Math.min(59, parseInt(logMinutes, 10) || 0));
    const totalHours = hrs + (mins / 60);

    if (hrs === 3 && mins > 0) {
      setPrayerError('Maximum allowed daily prayer time is 3 hours.');
      return;
    }
    if (totalHours < 0.5) {
      setPrayerError('Minimum prayer time required is 30 minutes.');
      return;
    }
    if (totalHours > 3.0) {
      setPrayerError('Maximum allowed daily prayer time is 3 hours.');
      return;
    }

    setIsSubmittingPrayer(true);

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

      setPrayerSuccess(`Recorded ${hrs}h ${mins}m of prayer!`);
      setReflection('');
      setLogHours(1);
      setLogMinutes(0);
      setPrayerCategory('Personal Prayer');

      setTimeout(() => setPrayerSuccess(''), 3000);
    } catch (err) {
      setPrayerError('Failed to record prayer session. Please try again.');
      console.error(err);
    } finally {
      setIsSubmittingPrayer(false);
    }
  };

  // Bible Study Log Submission (Min 3, Max 20 Chapters per day)
  const handleBibleLogSubmit = async (e) => {
    e.preventDefault();
    setBibleError('');
    setBibleSuccess('');

    const chCount = selectedChapters.length;
    const vCount = Math.max(0, parseInt(versesMemorized, 10) || 0);
    const totalDailyChapters = chaptersAlreadyLoggedForSelectedDate + chCount;

    if (chCount < MIN_DAILY_CHAPTERS) {
      setBibleError(
        `Minimum requirement is ${MIN_DAILY_CHAPTERS} chapters per session (you selected ${chCount}). If a short book has fewer than 3 chapters, combine chapters from another book or select at least 3 chapters.`
      );
      return;
    }

    if (chCount > MAX_DAILY_CHAPTERS) {
      setBibleError(`Maximum allowed is ${MAX_DAILY_CHAPTERS} chapters per day (you selected ${chCount}).`);
      return;
    }

    if (totalDailyChapters > MAX_DAILY_CHAPTERS) {
      const remaining = Math.max(0, MAX_DAILY_CHAPTERS - chaptersAlreadyLoggedForSelectedDate);
      setBibleError(
        `Daily limit is ${MAX_DAILY_CHAPTERS} chapters. You already logged ${chaptersAlreadyLoggedForSelectedDate} chapter(s) for ${bibleDate} (${remaining} remaining today).`
      );
      return;
    }

    if (didJournal && !bibleTakeaway.trim()) {
      setBibleError('Please enter a 1-sentence takeaway to earn the +2 SM journaling bonus.');
      return;
    }

    setIsSubmittingBible(true);

    try {
      const displayName = user?.displayName || user?.email?.split('@')[0] || 'Berean Student';
      const formattedRange = formatChapterRanges(selectedChapters);
      const passageLabel = `${selectedBook} ${formattedRange}`;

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

      setBibleSuccess(`Logged +${calculatedScriptureMiles} Scripture Miles (${passageLabel})!`);
      setBibleTakeaway('');
      setBibleActionStep('');
      setVersesMemorized(0);
      setDidDeepDive(false);

      setTimeout(() => setBibleSuccess(''), 3000);
    } catch (err) {
      setBibleError('Failed to record Bible study mileage. Please try again.');
      console.error(err);
    } finally {
      setIsSubmittingBible(false);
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

  // Calculations: User Prayer Stats & Category Breakdown
  const userStats = useMemo(() => {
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
    let allTimeHours = 0;
    const activePrayerDates = new Set();
    const categoryTotals = {};
    PRAYER_CATEGORIES.forEach(cat => { categoryTotals[cat] = 0; });

    userLogs.forEach(log => {
      const logDateObj = new Date(`${log.date}T00:00:00`);
      const hrs = Number(log.duration) || 0;
      allTimeHours += hrs;
      if (log.date === todayIso) todayHours += hrs;
      if (logDateObj >= startOfWeek) weekHours += hrs;
      if (logDateObj >= thirtyDaysAgo) total30DayHours += hrs;
      if (log.date >= BIBLE_CHALLENGE_START && log.date <= BIBLE_CHALLENGE_END) {
        activePrayerDates.add(log.date);
      }
      const cat = log.category || 'Personal Prayer';
      categoryTotals[cat] = (categoryTotals[cat] || 0) + hrs;
    });

    const progressPercent = Math.min(100, Math.round((total30DayHours / PRAYER_GOAL_HOURS) * 100));

    return {
      todayHours,
      weekHours,
      total30DayHours,
      allTimeHours,
      goal30Day: PRAYER_GOAL_HOURS,
      progressPercent,
      activePrayerDates,
      categoryTotals,
      totalEntries: userLogs.length
    };
  }, [userLogs, todayIso]);

  // Calculations: User Bible Study Mileage Stats
  const userBibleStats = useMemo(() => {
    let todaySM = 0;
    let todayChapters = 0;
    let challengeSM = 0;
    let challengeChapters = 0;
    let allTimeSM = 0;
    let allTimeChapters = 0;
    const activeChallengeDates = new Set();
    const allActiveStudyDates = new Set();
    const bookChapterMap = {};

    userBibleLogs.forEach(log => {
      const sm = Number(log.scriptureMiles) || 0;
      const ch = Number(log.chapters) || 0;
      allTimeSM += sm;
      allTimeChapters += ch;
      if (log.date) allActiveStudyDates.add(log.date);

      if (log.date === todayIso) {
        todaySM += sm;
        todayChapters += ch;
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
      todayChapters,
      challengeSM,
      challengeChapters,
      allTimeSM,
      allTimeChapters,
      progressPercent,
      activeChallengeDates,
      allActiveStudyDates,
      booksStudiedSummary,
      totalEntries: userBibleLogs.length,
      tier
    };
  }, [userBibleLogs, todayIso]);

  // Consecutive Day Streak across Study & Pray
  const currentStreakDays = useMemo(() => {
    const activeDates = new Set(userBibleStats.allActiveStudyDates);
    userLogs.forEach(log => {
      if (log.date) activeDates.add(log.date);
    });

    if (activeDates.size === 0) return 0;

    const cursor = new Date(`${todayIso}T00:00:00`);
    const todayStr = getLocalIsoDate(cursor);

    if (!activeDates.has(todayStr)) {
      cursor.setDate(cursor.getDate() - 1);
      const yesterdayStr = getLocalIsoDate(cursor);
      if (!activeDates.has(yesterdayStr)) return 0;
    }

    let streak = 0;
    while (activeDates.has(getLocalIsoDate(cursor))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }, [userBibleStats.allActiveStudyDates, userLogs, todayIso]);

  // Aggregate Prayer Leaderboards & Total Community Members
  const { leaderboards, totalSubscribers } = useMemo(() => {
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
      const logDateObj = new Date(`${log.date}T00:00:00`);
      const hrs = Number(log.duration) || 0;
      const uid = log.userId || 'anon';
      const uName = log.userName || 'Prayer Warrior';

      if (uid && uid !== 'anon') subscriberSet.add(uid);

      if (!mapAllTime[uid]) mapAllTime[uid] = { id: uid, name: uName, value: 0 };
      mapAllTime[uid].value += hrs;

      if (log.date === todayIso) {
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

    communityBibleLogs.forEach(log => {
      if (log.userId && log.userId !== 'anon') subscriberSet.add(log.userId);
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
  }, [communityLogs, communityBibleLogs, user, todayIso]);

  // Aggregate Bible Study Mileage Leaderboards
  const bibleLeaderboards = useMemo(() => {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const mapAllTime = {};
    const mapDaily = {};
    const mapWeekly = {};
    const map30Days = {};

    communityBibleLogs.forEach(log => {
      const logDateObj = new Date(`${log.date}T00:00:00`);
      const sm = Number(log.scriptureMiles) || 0;
      const uid = log.userId || 'anon';
      const uName = log.userName || 'Berean Student';

      if (!mapAllTime[uid]) mapAllTime[uid] = { id: uid, name: uName, value: 0 };
      mapAllTime[uid].value += sm;

      if (log.date === todayIso) {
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
      alltime: Object.values(mapAllTime).sort((a, b) => b.value - a.value).slice(0, 10),
      daily: Object.values(mapDaily).sort((a, b) => b.value - a.value).slice(0, 10),
      weekly: Object.values(mapWeekly).sort((a, b) => b.value - a.value).slice(0, 10),
      '30days': Object.values(map30Days).sort((a, b) => b.value - a.value).slice(0, 10),
    };
  }, [communityBibleLogs, todayIso]);

  // Combined & Filtered History Feed (Study + Pray)
  const combinedHistory = useMemo(() => {
    const bibleItems = userBibleLogs.map(log => ({
      ...log,
      entryType: 'BIBLE'
    }));
    const prayerItems = userLogs.map(log => ({
      ...log,
      entryType: 'PRAYER'
    }));
    const merged = [...bibleItems, ...prayerItems].sort(
      (a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date)
    );

    const q = historySearch.trim().toLowerCase();

    return merged.filter(item => {
      if (historyFilter !== 'ALL' && item.entryType !== historyFilter) return false;
      if (historyDateFilter && item.date !== historyDateFilter) return false;
      if (!q) return true;

      const haystack = [
        item.passage,
        item.book,
        item.takeaway,
        item.actionStep,
        item.category,
        item.reflection,
        item.displayDuration,
        item.date
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [userBibleLogs, userLogs, historyFilter, historySearch, historyDateFilter]);

  const handleCopySummary = async () => {
    const memberLabel = user?.displayName || user?.email?.split('@')[0] || 'Member';
    const summaryText = [
      `PDM Study & Pray Summary — ${memberLabel} (${todayIso})`,
      `• Streak: ${currentStreakDays} day(s) | Rank: ${userBibleStats.tier}`,
      `• Bible Study: ${userBibleStats.challengeSM} SM (${userBibleStats.challengeChapters} ch in Dec 1–30; ${userBibleStats.allTimeChapters} ch all-time)`,
      `• Prayer Mileage: ${userStats.total30DayHours.toFixed(1)} hrs (30-day) | ${userStats.allTimeHours.toFixed(1)} hrs (all-time)`
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      setCopiedSummary(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white">
        <Sparkles className="w-12 h-12 text-amber-400 animate-spin mb-4" />
        <p className="text-slate-400 font-medium">Entering Study & Pray Sanctuary...</p>
      </div>
    );
  }

  // --- UNAUTHENTICATED VIEW ---
  if (!user) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'} flex items-center justify-center p-4 transition-colors duration-300`}>
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center gap-2 px-4 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 via-amber-500 to-purple-600 shadow-lg shadow-purple-500/20 mb-4">
              <BookOpen className="w-7 h-7 text-white" />
              <Flame className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-emerald-300 via-amber-300 to-purple-400 bg-clip-text text-transparent">
              PDM Study & Pray
            </h1>
            <p className="text-sm text-slate-400 mt-2">
              Daily Bible Study Mileage, Prayer Endurance & Fellowship Forum.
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
                  className="w-full py-3 mt-2 rounded-xl bg-gradient-to-r from-emerald-500 via-amber-500 to-amber-600 hover:opacity-95 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/25 transition active:scale-[0.98]"
                >
                  {authMode === 'signup' ? 'Create Account' : 'Sign In'}
                </button>
              </form>
            )}
          </div>
          
          <div className="mt-6 text-center text-xs text-slate-500">
            Acts 6:4 — Give ourselves continually to prayer, and to the ministry of the word.
          </div>
        </div>
      </div>
    );
  }

  // --- AUTHENTICATED MAIN APPLICATION (UNIFIED STUDY & PRAY) ---
  const studyMetToday = userBibleStats.todayChapters >= MIN_DAILY_CHAPTERS && userBibleStats.todayChapters <= MAX_DAILY_CHAPTERS;
  const prayMetToday = userStats.todayHours >= 0.5;

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'} transition-colors duration-300 pb-16`}>
      
      {/* Top Navbar */}
      <header className={`sticky top-0 z-40 border-b ${darkMode ? 'bg-slate-900/85 border-slate-800 backdrop-blur-md' : 'bg-white/85 border-slate-200 backdrop-blur-md'}`}>
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md bg-gradient-to-tr from-emerald-500 via-amber-500 to-purple-600 shadow-amber-500/20">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-extrabold text-base leading-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-300 via-amber-300 to-amber-500">
                PDM Study & Pray
              </h1>
              <p className="text-[11px] text-slate-400">
                Bible Study (3–20 ch/day) & Prayer Endurance (30m–3h/day)
              </p>
            </div>
          </div>

          {/* Live Dual Status Pills */}
          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('log')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold hover:bg-emerald-500/25 transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Study Today: {userBibleStats.todayChapters}/{MAX_DAILY_CHAPTERS} ch ({userBibleStats.todaySM} SM)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('log')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold hover:bg-amber-500/25 transition"
            >
              <Flame className="w-3.5 h-3.5" />
              <span>Pray Today: {userStats.todayHours.toFixed(1)} hrs</span>
            </button>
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
              <div className="w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs bg-gradient-to-tr from-emerald-500/30 to-amber-500/30 border border-amber-500/40 text-amber-300">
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

        {/* Unified Study & Pray Cohort Banner */}
        <div className={`p-5 rounded-3xl border flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${darkMode ? 'bg-gradient-to-r from-emerald-950/50 via-slate-900 to-amber-950/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                {challengeContext.status === 'active'
                  ? `30-Day Cohort • Day ${challengeContext.currentDay.day} of 30 (${challengeContext.currentDay.label})`
                  : challengeContext.status === 'upcoming'
                    ? `Dec 1–30 Cohort • Starts in ${challengeContext.daysUntilStart}d`
                    : 'Study & Pray 30-Day Cohort'}
              </span>
              <span className="text-xs font-semibold text-teal-400 flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> Rank: {userBibleStats.tier}
              </span>
              <span className="text-xs font-semibold text-amber-300 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" /> Streak: {currentStreakDays}d
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-extrabold">
              Give Ourselves Continually to the Word & Prayer
            </h2>
            <p className="text-xs text-slate-400">
              Daily Rhythm: Study <strong className="text-emerald-300">{MIN_DAILY_CHAPTERS}–{MAX_DAILY_CHAPTERS} Bible chapters</strong> and pray <strong className="text-amber-300">30 mins – 3 hours</strong> every day.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('log')}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-amber-500 hover:opacity-95 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition shrink-0 self-start lg:self-center"
          >
            + Log Study & Pray
          </button>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition shrink-0 ${activeTab === 'dashboard' ? 'bg-gradient-to-r from-emerald-500 to-amber-500 text-slate-950 shadow-md' : darkMode ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'}`}
          >
            <Trophy className="w-4 h-4" />
            Dashboard & Leaderboards
          </button>

          <button
            onClick={() => setActiveTab('log')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition shrink-0 ${activeTab === 'log' ? 'bg-gradient-to-r from-emerald-500 to-amber-500 text-slate-950 shadow-md' : darkMode ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'}`}
          >
            <Plus className="w-4 h-4" />
            Log Study & Pray
          </button>

          <button
            onClick={() => setActiveTab('challenge')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition shrink-0 ${activeTab === 'challenge' ? 'bg-gradient-to-r from-emerald-500 to-amber-500 text-slate-950 shadow-md' : darkMode ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'}`}
          >
            <Calendar className="w-4 h-4" />
            30-Day Tracker & Books
          </button>

          <button
            onClick={() => setActiveTab('forum')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition shrink-0 ${activeTab === 'forum' ? 'bg-gradient-to-r from-emerald-500 to-amber-500 text-slate-950 shadow-md' : darkMode ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'}`}
          >
            <MessageSquare className="w-4 h-4" />
            Discussion Forum ({discussionPosts.length})
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition shrink-0 ${activeTab === 'history' ? 'bg-gradient-to-r from-emerald-500 to-amber-500 text-slate-950 shadow-md' : darkMode ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white' : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'}`}
          >
            <BookmarkCheck className="w-4 h-4" />
            My Logs ({userBibleStats.totalEntries + userStats.totalEntries})
          </button>
        </div>

        {/* =====================================================================
            VIEW 1: SIDE-BY-SIDE LOGGING (BIBLE STUDY + PRAYER MILEAGE)
           ===================================================================== */}
        {activeTab === 'log' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* LEFT 7 COLUMNS: BIBLE STUDY LOGGING */}
            <div className={`lg:col-span-7 p-6 sm:p-7 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-emerald-500/30 shadow-xl' : 'bg-white border-slate-200 shadow-md'}`}>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-emerald-400" />
                    1. Log Bible Study
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Min {MIN_DAILY_CHAPTERS} – Max {MAX_DAILY_CHAPTERS} chapters/day ({chaptersAlreadyLoggedForSelectedDate}/{MAX_DAILY_CHAPTERS} logged on {bibleDate}).
                  </p>
                </div>
                <div className="px-3.5 py-1.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-extrabold">
                  +{calculatedScriptureMiles} SM
                </div>
              </div>

              {bibleError && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>{bibleError}</span>
                </div>
              )}

              {bibleSuccess && (
                <div className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{bibleSuccess}</span>
                </div>
              )}

              <form onSubmit={handleBibleLogSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Testament</label>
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
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs sm:text-sm outline-none transition text-white font-semibold"
                    >
                      {filteredBooks.map((book) => (
                        <option key={book.name} value={book.name}>
                          {book.name} ({book.chapters} ch)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Date</label>
                    <input
                      type="date"
                      value={bibleDate}
                      onChange={(e) => { setBibleDate(e.target.value); setBibleError(''); }}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs sm:text-sm outline-none transition text-white"
                    />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                      <CheckSquare className="w-4 h-4 text-emerald-400" />
                      Chapters in {selectedBook} (Min {MIN_DAILY_CHAPTERS}, Max {MAX_DAILY_CHAPTERS}):
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleSelectMaxChapters}
                        className="text-[11px] font-semibold text-emerald-400 hover:underline"
                      >
                        Select {activeBookObj.chapters > MAX_DAILY_CHAPTERS ? `Max (${MAX_DAILY_CHAPTERS})` : `All (${activeBookObj.chapters})`}
                      </button>
                      <span className="text-slate-600">|</span>
                      <button
                        type="button"
                        onClick={() => { setSelectedChapters([]); setBibleError(''); }}
                        className="text-[11px] font-semibold text-slate-400 hover:text-white"
                      >
                        Clear
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-slate-400">Range:</span>
                    <input
                      type="number"
                      min={1}
                      max={activeBookObj.chapters}
                      value={rangeFrom}
                      onChange={(e) => setRangeFrom(e.target.value)}
                      className="w-14 px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-center text-white font-bold outline-none focus:border-emerald-500"
                    />
                    <span className="text-slate-400">to</span>
                    <input
                      type="number"
                      min={1}
                      max={activeBookObj.chapters}
                      value={rangeTo}
                      onChange={(e) => setRangeTo(e.target.value)}
                      className="w-14 px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-center text-white font-bold outline-none focus:border-emerald-500"
                    />
                    <button
                      type="button"
                      onClick={applyChapterRange}
                      className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold hover:bg-emerald-500/30 transition"
                    >
                      Apply
                    </button>
                  </div>

                  <div className="max-h-40 overflow-y-auto pr-1 grid grid-cols-6 sm:grid-cols-10 gap-1.5 pt-1">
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
                    <span className={`font-bold ${selectedChapters.length < MIN_DAILY_CHAPTERS ? 'text-amber-400' : 'text-emerald-400'}`}>
                      {selectedChapters.length > 0
                        ? `Selected: ${selectedBook} ${formatChapterRanges(selectedChapters)}`
                        : `Select at least ${MIN_DAILY_CHAPTERS} chapters`}
                    </span>
                    <span className={`font-semibold ${selectedChapters.length < MIN_DAILY_CHAPTERS || selectedChapters.length > MAX_DAILY_CHAPTERS ? 'text-amber-400' : 'text-slate-400'}`}>
                      {selectedChapters.length} / {MAX_DAILY_CHAPTERS} ch ({selectedChapters.length} SM)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <label className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition ${didJournal ? 'border-emerald-500/50 bg-emerald-500/10' : 'border-slate-800 bg-slate-950'}`}>
                    <div>
                      <span className="text-xs font-bold block text-white">Journal</span>
                      <span className="text-[10px] text-slate-400">Takeaway</span>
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

                  <label className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition ${didDeepDive ? 'border-teal-500/50 bg-teal-500/10' : 'border-slate-800 bg-slate-950'}`}>
                    <div>
                      <span className="text-xs font-bold block text-white">Deep Dive</span>
                      <span className="text-[10px] text-slate-400">Word study</span>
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

                  <div className="p-2.5 rounded-xl border border-slate-800 bg-slate-950 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold block text-white">Verses</span>
                      <span className="text-[10px] text-slate-400">+2 SM each</span>
                    </div>
                    <input
                      type="number"
                      min={0}
                      max={20}
                      value={versesMemorized}
                      onChange={(e) => setVersesMemorized(e.target.value)}
                      className="w-12 px-1.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-center text-xs font-bold text-white outline-none focus:border-emerald-500"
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
                    placeholder="What key truth stood out from today's chapters?"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs sm:text-sm outline-none transition resize-none text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Obedience / Action Step (Optional)</label>
                  <input
                    type="text"
                    value={bibleActionStep}
                    onChange={(e) => setBibleActionStep(e.target.value)}
                    placeholder="How will you apply what you studied today?"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs sm:text-sm outline-none transition text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingBible}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/25 transition disabled:opacity-50"
                >
                  {isSubmittingBible
                    ? 'Saving Study Log...'
                    : `+ Log ${selectedChapters.length} Chapter(s) (+${calculatedScriptureMiles} SM)`}
                </button>
              </form>
            </div>

            {/* RIGHT 5 COLUMNS: PRAYER MILEAGE LOGGING */}
            <div className={`lg:col-span-5 p-6 sm:p-7 rounded-3xl border h-fit ${darkMode ? 'bg-slate-900/90 border-amber-500/30 shadow-xl' : 'bg-white border-slate-200 shadow-md'}`}>
              <div className="mb-5">
                <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                  <Flame className="w-5 h-5 text-amber-400" />
                  2. Log Prayer Mileage
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Minimum 30 minutes, maximum 3 hours per session.
                </p>
              </div>

              {prayerError && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>{prayerError}</span>
                </div>
              )}

              {prayerSuccess && (
                <div className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{prayerSuccess}</span>
                </div>
              )}

              <form onSubmit={handleLogSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Prayer Duration</label>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="block text-[11px] text-slate-500 mb-1">Hours (0 - 3)</span>
                      <input
                        type="number"
                        min={0}
                        max={3}
                        value={logHours}
                        onChange={(e) => setLogHours(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 text-sm outline-none transition text-white font-bold"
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
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 text-sm outline-none transition text-white font-bold"
                      />
                    </div>
                  </div>
                  <div className="mt-1.5 text-xs text-amber-400 font-semibold">
                    Total: {parseInt(logHours || 0, 10)} hr(s) {parseInt(logMinutes || 0, 10)} min(s)
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Prayer Category</label>
                  <select
                    value={prayerCategory}
                    onChange={(e) => setPrayerCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 text-xs sm:text-sm outline-none transition text-white"
                  >
                    {PRAYER_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Date</label>
                  <input
                    type="date"
                    value={logDate}
                    onChange={(e) => setLogDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 text-xs sm:text-sm outline-none transition text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Prayer Focus / Burdens (Optional)</label>
                  <textarea
                    rows={3}
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                    placeholder="What scriptures or burdens did you pray through today?"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 text-xs sm:text-sm outline-none transition resize-none text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingPrayer}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/25 transition disabled:opacity-50"
                >
                  {isSubmittingPrayer ? 'Recording Prayer...' : '+ Submit Prayer Log'}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* =====================================================================
            VIEW 2: UNIFIED DASHBOARD & DUAL LEADERBOARDS (STUDY + PRAY)
           ===================================================================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* 4 Key Metrics Covering Both Study & Pray */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">Today's Bible Study</span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <BookOpen className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl font-extrabold text-emerald-400">{userBibleStats.todaySM} SM</span>
                  <span className="text-xs text-slate-400 ml-1.5 font-medium">
                    ({userBibleStats.todayChapters}/{MAX_DAILY_CHAPTERS} ch)
                  </span>
                </div>
              </div>

              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">Today's Prayer Mileage</span>
                  <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                    <Flame className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl font-extrabold text-amber-400">{userStats.todayHours.toFixed(1)}</span>
                  <span className="text-xs text-slate-400 ml-1.5 font-medium">hrs logged</span>
                </div>
              </div>

              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">30-Day Study Mileage</span>
                  <div className="w-8 h-8 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl font-extrabold text-teal-400">{userBibleStats.challengeSM}</span>
                  <span className="text-xs text-slate-400 ml-1.5 font-medium">
                    / {BIBLE_GOAL_SM} SM ({userBibleStats.challengeChapters} ch)
                  </span>
                </div>
              </div>

              <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">30-Day Prayer Mileage</span>
                  <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl font-extrabold text-purple-400">{userStats.total30DayHours.toFixed(1)}</span>
                  <span className="text-xs text-slate-400 ml-1.5 font-medium">
                    / {PRAYER_GOAL_HOURS} hrs ({userStats.progressPercent}%)
                  </span>
                </div>
              </div>
            </div>

            {/* Today's Rhythm Checklist + Prayer Category Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'} space-y-4`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-emerald-400" />
                    Today's Rhythm Checklist ({todayIso})
                  </h3>
                  <span className="text-xs font-extrabold text-amber-300">{currentStreakDays}d Streak</span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className={`p-3.5 rounded-2xl border flex items-center justify-between ${studyMetToday ? 'border-emerald-500/40 bg-emerald-500/10' : 'border-slate-800 bg-slate-950/60'}`}>
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className={`w-4 h-4 ${studyMetToday ? 'text-emerald-400' : 'text-slate-600'}`} />
                      <div>
                        <span className="font-bold block">Bible Study ({MIN_DAILY_CHAPTERS}–{MAX_DAILY_CHAPTERS} chapters)</span>
                        <span className="text-[11px] text-slate-400">
                          Logged today: {userBibleStats.todayChapters} chapter(s) ({userBibleStats.todaySM} SM)
                        </span>
                      </div>
                    </div>
                    <span className={`font-extrabold ${studyMetToday ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {studyMetToday ? 'Done' : 'Pending'}
                    </span>
                  </div>

                  <div className={`p-3.5 rounded-2xl border flex items-center justify-between ${prayMetToday ? 'border-amber-500/40 bg-amber-500/10' : 'border-slate-800 bg-slate-950/60'}`}>
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className={`w-4 h-4 ${prayMetToday ? 'text-amber-400' : 'text-slate-600'}`} />
                      <div>
                        <span className="font-bold block">Prayer Endurance (Min 30m – Max 3h)</span>
                        <span className="text-[11px] text-slate-400">
                          Logged today: {userStats.todayHours.toFixed(1)} hr(s)
                        </span>
                      </div>
                    </div>
                    <span className={`font-extrabold ${prayMetToday ? 'text-amber-400' : 'text-slate-400'}`}>
                      {prayMetToday ? 'Done' : 'Pending'}
                    </span>
                  </div>
                </div>
              </div>

              <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'} space-y-4`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-400" />
                    Prayer Category Breakdown
                  </h3>
                  <span className="text-xs font-extrabold text-amber-400">
                    {userStats.allTimeHours.toFixed(1)} hrs total
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  {PRAYER_CATEGORIES.map((cat) => {
                    const hrs = userStats.categoryTotals[cat] || 0;
                    const pct = userStats.allTimeHours > 0 ? Math.min(100, Math.round((hrs / userStats.allTimeHours) * 100)) : 0;
                    return (
                      <div key={cat} className="space-y-1">
                        <div className="flex justify-between font-semibold">
                          <span className="text-slate-300">{cat}</span>
                          <span className="text-amber-400">{hrs.toFixed(1)} hrs ({pct}%)</span>
                        </div>
                        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-amber-500 h-full transition-all duration-300" style={{ width: `${pct}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Period Selector for Both Leaderboards */}
            <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'} space-y-6`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-amber-400" />
                    Study & Pray Leaderboards ({totalSubscribers} Active Members)
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Tracking community consistency in both Bible Study Mileage and Prayer Hours.
                  </p>
                </div>

                <div className="flex bg-slate-800/60 p-1 rounded-xl self-start sm:self-auto border border-slate-700/50 flex-wrap gap-1">
                  <button
                    onClick={() => setLeaderboardTab('alltime')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${leaderboardTab === 'alltime' ? 'bg-gradient-to-r from-emerald-500 to-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
                  >
                    All Total
                  </button>
                  <button
                    onClick={() => setLeaderboardTab('daily')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${leaderboardTab === 'daily' ? 'bg-gradient-to-r from-emerald-500 to-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
                  >
                    Daily
                  </button>
                  <button
                    onClick={() => setLeaderboardTab('weekly')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${leaderboardTab === 'weekly' ? 'bg-gradient-to-r from-emerald-500 to-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
                  >
                    Weekly
                  </button>
                  <button
                    onClick={() => setLeaderboardTab('30days')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${leaderboardTab === '30days' ? 'bg-gradient-to-r from-emerald-500 to-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
                  >
                    30-Day
                  </button>
                </div>
              </div>

              {/* Dual Side-by-Side Leaderboards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Bible Study Leaderboard */}
                <div className={`p-4 sm:p-5 rounded-2xl border ${darkMode ? 'bg-slate-950/60 border-emerald-500/20' : 'bg-slate-50 border-slate-200'}`}>
                  <h3 className="text-sm font-extrabold text-emerald-400 flex items-center gap-2 mb-3">
                    <BookOpen className="w-4 h-4" />
                    Top Bible Study (Scripture Miles)
                  </h3>
                  <div className="space-y-2.5">
                    {bibleLeaderboards[leaderboardTab].length === 0 ? (
                      <div className="p-6 text-center text-xs text-slate-500">
                        No Scripture Miles logged for this period yet.
                      </div>
                    ) : (
                      bibleLeaderboards[leaderboardTab].map((item, index) => {
                        const rank = index + 1;
                        return (
                          <div key={item.id} className={`flex items-center justify-between p-3 rounded-xl border ${item.id === user.uid ? 'border-emerald-500/50 bg-emerald-500/10' : darkMode ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'}`}>
                            <div className="flex items-center gap-2.5">
                              <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${rank === 1 ? 'bg-emerald-500 text-slate-950' : rank === 2 ? 'bg-slate-300 text-slate-950' : rank === 3 ? 'bg-teal-700 text-white' : 'bg-slate-800 text-slate-400'}`}>
                                {rank}
                              </span>
                              <span className="text-xs font-semibold">{item.name}</span>
                            </div>
                            <span className="text-xs font-extrabold text-emerald-400">{item.value} SM</span>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Prayer Mileage Leaderboard */}
                <div className={`p-4 sm:p-5 rounded-2xl border ${darkMode ? 'bg-slate-950/60 border-amber-500/20' : 'bg-slate-50 border-slate-200'}`}>
                  <h3 className="text-sm font-extrabold text-amber-400 flex items-center gap-2 mb-3">
                    <Flame className="w-4 h-4" />
                    Top Prayer Warriors (Hours)
                  </h3>
                  <div className="space-y-2.5">
                    {leaderboards[leaderboardTab].length === 0 ? (
                      <div className="p-6 text-center text-xs text-slate-500">
                        No prayer hours logged for this period yet.
                      </div>
                    ) : (
                      leaderboards[leaderboardTab].map((item, index) => {
                        const rank = index + 1;
                        return (
                          <div key={item.id} className={`flex items-center justify-between p-3 rounded-xl border ${item.id === user.uid ? 'border-amber-500/50 bg-amber-500/10' : darkMode ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'}`}>
                            <div className="flex items-center gap-2.5">
                              <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${rank === 1 ? 'bg-amber-500 text-slate-950' : rank === 2 ? 'bg-slate-300 text-slate-950' : rank === 3 ? 'bg-amber-700 text-white' : 'bg-slate-800 text-slate-400'}`}>
                                {rank}
                              </span>
                              <span className="text-xs font-semibold">{item.name}</span>
                            </div>
                            <span className="text-xs font-extrabold text-amber-400">{item.value.toFixed(1)} hrs</span>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            VIEW 3: 30-DAY TRACKER (BIBLE STUDY + PRAYER PROGRESS & BOOKS)
           ===================================================================== */}
        {activeTab === 'challenge' && (
          <div className="space-y-6">
            {/* Dual 30-Day Progress Bars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-emerald-500/30' : 'bg-white border-slate-200 shadow-sm'} space-y-3`}>
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-emerald-400" />
                    30-Day Bible Study Target
                  </h2>
                  <span className="text-xs font-extrabold text-emerald-400">
                    {userBibleStats.challengeSM} / {BIBLE_GOAL_SM} SM ({userBibleStats.progressPercent}%)
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  {userBibleStats.challengeChapters} chapters covered across {userBibleStats.activeChallengeDates.size} / 30 days.
                </p>
                <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-500" style={{ width: `${userBibleStats.progressPercent}%` }}></div>
                </div>
              </div>

              <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-amber-500/30' : 'bg-white border-slate-200 shadow-sm'} space-y-3`}>
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold flex items-center gap-2">
                    <Flame className="w-5 h-5 text-amber-400" />
                    30-Day Prayer Endurance Target
                  </h2>
                  <span className="text-xs font-extrabold text-amber-400">
                    {userStats.total30DayHours.toFixed(1)} / {PRAYER_GOAL_HOURS} hrs ({userStats.progressPercent}%)
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  {userStats.activePrayerDates.size} / 30 days logged in the current challenge window.
                </p>
                <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-amber-500 to-orange-400 h-full transition-all duration-500" style={{ width: `${userStats.progressPercent}%` }}></div>
                </div>
              </div>
            </div>

            {/* 30-Day Combined Calendar Grid */}
            <div className={`p-6 sm:p-8 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'} space-y-4`}>
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-teal-400" />
                  30-Day Study & Pray Consistency Calendar (Dec 1 – Dec 30, 2026)
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Click any day to log your Bible chapters and prayer hours for that date.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-6 gap-2.5 pt-2">
                {CHALLENGE_DAYS.map((item) => {
                  const studied = userBibleStats.activeChallengeDates.has(item.date);
                  const prayed = userStats.activePrayerDates.has(item.date);
                  const bothDone = studied && prayed;
                  const isToday = item.date === todayIso;

                  return (
                    <button
                      key={item.day}
                      type="button"
                      onClick={() => {
                        setBibleDate(item.date);
                        setLogDate(item.date);
                        setActiveTab('log');
                      }}
                      className={`p-3 rounded-2xl border text-left transition flex flex-col justify-between gap-2 ${
                        bothDone
                          ? 'border-emerald-500/60 bg-gradient-to-br from-emerald-500/15 to-amber-500/15'
                          : studied || prayed
                            ? 'border-teal-500/40 bg-slate-900'
                            : isToday
                              ? 'border-amber-400 bg-amber-500/10'
                              : darkMode
                                ? 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                                : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-white">Day {item.day}</span>
                        {bothDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                      </div>
                      <span className="text-[11px] text-slate-400">{item.label}</span>
                      <div className="flex items-center gap-1.5 text-[10px] font-bold">
                        <span className={studied ? 'text-emerald-400' : 'text-slate-500'}>
                          {studied ? 'Study ✓' : 'Study'}
                        </span>
                        <span className="text-slate-600">•</span>
                        <span className={prayed ? 'text-amber-400' : 'text-slate-500'}>
                          {prayed ? 'Pray ✓' : 'Pray'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bible Books & Chapters Covered */}
            <div className={`p-6 sm:p-8 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <h3 className="text-lg font-bold flex items-center gap-2 mb-1">
                <BookOpen className="w-5 h-5 text-emerald-400" />
                Bible Books & Chapters Covered
              </h3>
              <p className="text-xs text-slate-400 mb-5">
                Automatic tracker showing every book and chapter range you have studied.
              </p>

              {userBibleStats.booksStudiedSummary.length === 0 ? (
                <p className="text-xs text-slate-500 py-6 text-center">
                  No chapters covered yet. Click "Log Study & Pray" to record your first session!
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
        )}

        {/* =====================================================================
            VIEW 4: COMMUNITY DISCUSSION FORUM & COMMENTS
           ===================================================================== */}
        {activeTab === 'forum' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className={`p-6 rounded-3xl border h-fit ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
              <h2 className="text-lg font-bold flex items-center gap-2 mb-1">
                <MessageSquare className="w-5 h-5 text-emerald-400" />
                Start a Discussion
              </h2>
              <p className="text-xs text-slate-400 mb-4">
                Share a scripture revelation, prayer burden, or encouragement with the community.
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
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Scripture / Prayer Tag (Optional)</label>
                  <input
                    type="text"
                    value={postPassageTag}
                    onChange={(e) => setPostPassageTag(e.target.value)}
                    placeholder="e.g. John 3:16 or Intercession"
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
                  className="w-full py-3 rounded-xl font-bold text-xs shadow-lg transition flex items-center justify-center gap-2 disabled:opacity-50 bg-gradient-to-r from-emerald-500 to-amber-500 text-slate-950"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isPostingDiscussion ? 'Publishing...' : 'Post to Forum'}</span>
                </button>
              </form>
            </div>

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
                        ? 'bg-gradient-to-r from-emerald-500 to-amber-500 text-slate-950'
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
                          ? 'bg-gradient-to-r from-emerald-500 to-amber-500 text-slate-950'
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
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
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

                        <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line text-slate-200">
                          {post.content}
                        </p>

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
                              className="px-3.5 py-2 rounded-xl text-xs font-bold transition disabled:opacity-40 bg-emerald-500 hover:bg-emerald-400 text-slate-950"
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
            VIEW 5: UNIFIED STUDY & PRAY LOGS HISTORY (READ-ONLY RECORDS)
           ===================================================================== */}
        {activeTab === 'history' && (
          <div className={`p-6 rounded-3xl border ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-sm'} max-w-3xl mx-auto space-y-5`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <BookmarkCheck className="w-5 h-5 text-emerald-400" />
                My Study & Pray Logs
              </h2>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-200 transition"
                >
                  {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
                  <span>{copiedSummary ? 'Copied Summary' : 'Copy Summary'}</span>
                </button>

                <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 gap-1">
                  {[
                    { id: 'ALL', label: `All (${userBibleStats.totalEntries + userStats.totalEntries})` },
                    { id: 'BIBLE', label: `Bible Study (${userBibleStats.totalEntries})` },
                    { id: 'PRAYER', label: `Prayer (${userStats.totalEntries})` }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setHistoryFilter(tab.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                        historyFilter === tab.id
                          ? 'bg-gradient-to-r from-emerald-500 to-amber-500 text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Search & Date Filter Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="sm:col-span-2 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                  placeholder="Search passages, takeaways, categories, or reflections..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs outline-none transition text-white"
                />
              </div>

              <div className="flex items-center gap-1.5">
                <input
                  type="date"
                  value={historyDateFilter}
                  onChange={(e) => setHistoryDateFilter(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs outline-none transition text-white"
                />
                {historyDateFilter && (
                  <button
                    type="button"
                    onClick={() => setHistoryDateFilter('')}
                    className="px-2.5 py-2 rounded-xl bg-slate-800 text-[11px] font-semibold text-slate-300 hover:text-white"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3">
              {combinedHistory.length === 0 ? (
                <p className="text-xs text-slate-500 py-6 text-center">No Study & Pray logs match your current view.</p>
              ) : (
                combinedHistory.map((log) =>
                  log.entryType === 'BIBLE' ? (
                    <div key={`bible-${log.id}`} className={`p-4 rounded-2xl border ${darkMode ? 'border-emerald-500/25 bg-slate-950/60' : 'border-slate-200 bg-slate-50'}`}>
                      <div className="flex justify-between items-center text-xs font-semibold mb-1">
                        <span className="text-emerald-400 flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5" />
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
                  ) : (
                    <div key={`prayer-${log.id}`} className={`p-4 rounded-2xl border ${darkMode ? 'border-amber-500/25 bg-slate-950/60' : 'border-slate-200 bg-slate-50'}`}>
                      <div className="flex justify-between items-center text-xs font-semibold mb-1">
                        <span className="text-amber-400 flex items-center gap-1.5">
                          <Flame className="w-3.5 h-3.5" />
                          {log.category}
                        </span>
                        <span className="text-slate-400">{log.date}</span>
                      </div>
                      <div className="text-sm font-extrabold text-amber-300">{log.displayDuration}</div>
                      {log.reflection && <p className="text-xs text-slate-300 mt-2 italic">"{log.reflection}"</p>}
                    </div>
                  )
                )
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}