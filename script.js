const GOOGLE_CLIENT_ID = "1090024671734-mhfn4o832uka2h1sbr5s3u8ho6v6ljl9.apps.googleusercontent.com";
const DEMO_EMAIL = "demo@mutolaa.uz";

class BaseEntity {
    constructor(id, title) {
        this.id = id;
        this.title = title;
    }
}

class TaskCard extends BaseEntity {
    constructor(id, title, description, priority, tag, dueDate) {
        super(id, title);
        this.description = description;
        this.priority = priority;
        this.tag = tag;
        this.dueDate = dueDate;
    }
}

class KanbanColumn extends BaseEntity {
    constructor(id, title, color, tasks = []) {
        super(id, title);
        this.color = color;
        this.tasks = tasks;
    }
}

class KanbanStore {
    static #idCounter = 100;
    #storagePrefix = "nexusboard_workspace_v2_";
    #usersKey = "nexusboard_users_v2";
    #sessionKey = "nexusboard_session_v2";
    #themeKey = "nexusboard_theme_v2";
    #currentUserKey = "guest";
    #state = null;

    constructor() {
        const session = this.getSession();
        if (session && session.email) {
            this.#currentUserKey = session.email.toLowerCase();
        }
        this.#state = this.loadWorkspace();
        this.#syncCounter();
    }

    static generateId(prefix) {
        KanbanStore.#idCounter += 1;
        return `${prefix}_${KanbanStore.#idCounter}`;
    }

    static createEmptyWorkspace() {
        return {
            activeBoardId: "board_1",
            boards: [
                {
                    id: "board_1",
                    title: "Mening loyiham",
                    icon: "fa-rocket",
                    columns: [
                        new KanbanColumn("col_1", "Rejalashtirilgan", "#6366F1", []),
                        new KanbanColumn("col_2", "Jarayonda", "#06B6D4", []),
                        new KanbanColumn("col_3", "Tekshiruvda", "#F59E0B", []),
                        new KanbanColumn("col_4", "Bajarildi", "#10B981", [])
                    ]
                }
            ]
        };
    }

    static createDemoWorkspace() {
        return {
            isDemoSeeded: true,
            activeBoardId: "board_1",
            boards: [
                {
                    id: "board_1",
                    title: "Mutolaa Platforma",
                    icon: "fa-rocket",
                    columns: [
                        new KanbanColumn("col_1", "Rejalashtirilgan", "#6366F1", [
                            new TaskCard(
                                "task_1",
                                "Kitoblar katalogi filtrini kengaytirish",
                                "Janr, muallif, til va reyting bo‘yicha ko‘p mezonli saralash qo‘shish.",
                                "high",
                                "Feature",
                                "24 Dek"
                            ),
                            new TaskCard(
                                "task_2",
                                "Audio kitoblar pleyer dizayni",
                                "Tezlikni boshqarish va boblar bo‘yicha o‘tish panelini chizish.",
                                "medium",
                                "UI/UX",
                                "25 Dek"
                            ),
                            new TaskCard(
                                "task_3",
                                "Foydalanuvchi profil sahifasini boyitish",
                                "O‘qilgan kitoblar statistikasi va oylik maqsad ko‘rsatkichini joylash.",
                                "low",
                                "Frontend",
                                "26 Dek"
                            ),
                            new TaskCard(
                                "task_4",
                                "Tungi o‘qish rejimini sozlash",
                                "Ko‘zga yumshoq sepia va qorong‘i shrift o‘lchamlarini moslashtirish.",
                                "medium",
                                "UI/UX",
                                "27 Dek"
                            ),
                            new TaskCard(
                                "task_5",
                                "Sevimli kitoblar ro‘yxatini eksport qilish",
                                "Saqlangan kitoblar ro‘yxatini PDF va JSON formatda yuklab olish.",
                                "low",
                                "Feature",
                                "28 Dek"
                            ),
                            new TaskCard(
                                "task_6",
                                "Izohlar bo‘limida spam nazorati",
                                "Takroriy sharhlar va taqiqlangan havolalarni avtomatik cheklash.",
                                "high",
                                "Backend",
                                "24 Dek"
                            ),
                            new TaskCard(
                                "task_7",
                                "Klaviatura tezkor tugmalarini qo‘shish",
                                "Qidiruv, yangi vazifa va modal yopish uchun yorliqlarni ulash.",
                                "low",
                                "Frontend",
                                "29 Dek"
                            ),
                            new TaskCard(
                                "task_8",
                                "Qidiruv tarixini saqlash moduli",
                                "Oxirgi 5 ta qidirilgan so‘rovni tezkor tavsiya sifatida chiqarish.",
                                "medium",
                                "Feature",
                                "26 Dek"
                            ),
                            new TaskCard(
                                "task_9",
                                "Mobil menyu animatsiyasini yaxshilash",
                                "Yon panel ochilish va yopilish harakatlarini yanada silliq qilish.",
                                "medium",
                                "UI/UX",
                                "25 Dek"
                            )
                        ]),
                        new KanbanColumn("col_2", "Jarayonda", "#06B6D4", [
                            new TaskCard(
                                "task_10",
                                "Drag & Drop tartiblash tizimi",
                                "Kartochkalarni ustunlararo va ustun ichida aniq joyga ko‘chirish.",
                                "high",
                                "Frontend",
                                "19 Dek"
                            ),
                            new TaskCard(
                                "task_11",
                                "Google OAuth orqali kirish integratsiyasi",
                                "Google akkaunt ma‘lumotlari va profil rasmini avtomatik olish.",
                                "high",
                                "Backend",
                                "18 Dek"
                            ),
                            new TaskCard(
                                "task_12",
                                "Form validatsiya va xatolarni ushlash",
                                "Email, ism va parol maydonlarini try/catch orqali xatosiz tekshirish.",
                                "medium",
                                "Frontend",
                                "20 Dek"
                            ),
                            new TaskCard(
                                "task_13",
                                "Savatcha hisob-kitob xatosini tuzatish",
                                "Chegirma qo‘llanganda umumiy summa noto‘g‘ri chiqishini to‘g‘rilash.",
                                "high",
                                "Bug",
                                "18 Dek"
                            ),
                            new TaskCard(
                                "task_14",
                                "Kitob sahifasi yuklanish tezligini oshirish",
                                "Rasmlarni kechiktirib yuklash va ortiqcha qayta chizishni kamaytirish.",
                                "medium",
                                "Frontend",
                                "21 Dek"
                            )
                        ]),
                        new KanbanColumn("col_3", "Tekshiruvda", "#F59E0B", [
                            new TaskCard(
                                "task_15",
                                "Responsive dizaynni telefonlarda test qilish",
                                "Kichik ekranlarda gorizontal skroll va modallarning joylashuvini sinash.",
                                "medium",
                                "Testing",
                                "19 Dek"
                            ),
                            new TaskCard(
                                "task_16",
                                "Dark va Light rejim kontrast tekshiruvi",
                                "Barcha matn, teg va tugmalar ikkala mavzuda ham aniq o‘qilishini ko‘rish.",
                                "low",
                                "Testing",
                                "20 Dek"
                            ),
                            new TaskCard(
                                "task_17",
                                "Parolni tasdiqlash mantiqini sinash",
                                "Ro‘yxatdan o‘tish va qayta kirishdagi barcha chekka holatlarni tekshirish.",
                                "high",
                                "Testing",
                                "18 Dek"
                            )
                        ]),
                        new KanbanColumn("col_4", "Bajarildi", "#10B981", [
                            new TaskCard(
                                "task_18",
                                "Obsidian Dark ranglar palitrasi",
                                "Chuqur qorong‘i fon, neon urg‘ular va glassmorphism kartalar yaratildi.",
                                "medium",
                                "UI/UX",
                                "12 Dek"
                            ),
                            new TaskCard(
                                "task_19",
                                "Adaptiv Light/Dark Favicon tizimi",
                                "Mavzu o‘zgarganda brauzer ikonkasi avtomatik yangilanadigan qilindi.",
                                "low",
                                "Feature",
                                "13 Dek"
                            ),
                            new TaskCard(
                                "task_20",
                                "Animatsiyali Loading va salomlashuv ekrani",
                                "Kirishdan so‘ng orbital loader va dinamik Hello salomlashuvi qo‘shildi.",
                                "high",
                                "UI/UX",
                                "14 Dek"
                            ),
                            new TaskCard(
                                "task_21",
                                "LocalStorage JSON sinxronizatsiyasi",
                                "Har bir foydalanuvchi doskalari brauzerda alohida saqlanadigan qilindi.",
                                "high",
                                "Backend",
                                "15 Dek"
                            ),
                            new TaskCard(
                                "task_22",
                                "Ustun yaratish va rang tanlash modali",
                                "Yangi ustun qo‘shish, tahrirlash va rangini almashtirish yakunlandi.",
                                "medium",
                                "Feature",
                                "15 Dek"
                            ),
                            new TaskCard(
                                "task_23",
                                "Prioritet bo‘yicha filtrlash tugmalari",
                                "High, Medium va Low darajadagi vazifalarni bir bosishda ajratish tayyor.",
                                "low",
                                "Frontend",
                                "16 Dek"
                            ),
                            new TaskCard(
                                "task_24",
                                "Barcha doskalarni JSON eksport qilish",
                                "Loyiha zaxira nusxasini bitta tugma bilan yuklab olish ishga tushirildi.",
                                "medium",
                                "Feature",
                                "16 Dek"
                            )
                        ])
                    ]
                }
            ]
        };
    }

    #getWorkspaceKey() {
        return `${this.#storagePrefix}${this.#currentUserKey}`;
    }

    #syncCounter() {
        let maxNum = 100;
        const extractNumber = (idStr) => {
            const parts = String(idStr).split("_");
            const num = Number(parts[1]);
            if (Number.isFinite(num) && num > maxNum) {
                maxNum = num;
            }
        };

        for (const board of this.#state.boards) {
            extractNumber(board.id);
            for (const column of board.columns) {
                extractNumber(column.id);
                for (const task of column.tasks) {
                    extractNumber(task.id);
                }
            }
        }
        KanbanStore.#idCounter = maxNum;
    }

    setCurrentUser(userKey, isNewUser = false) {
        this.#currentUserKey = String(userKey || "guest").trim().toLowerCase();
        const isDemoUser = this.#currentUserKey === DEMO_EMAIL;
        const existingRaw = localStorage.getItem(this.#getWorkspaceKey());

        if (isDemoUser) {
            let parsed = null;
            try {
                parsed = existingRaw ? JSON.parse(existingRaw) : null;
            } catch (error) {
                parsed = null;
            }
            if (!parsed || !parsed.isDemoSeeded || !Array.isArray(parsed.boards) || parsed.boards.length === 0) {
                this.#state = KanbanStore.createDemoWorkspace();
                this.#syncCounter();
                this.saveWorkspace();
                return;
            }
            this.#state = parsed;
            this.#syncCounter();
            return;
        }

        if (isNewUser || !existingRaw) {
            this.#state = KanbanStore.createEmptyWorkspace();
            this.#syncCounter();
            this.saveWorkspace();
        } else {
            this.#state = this.loadWorkspace();
            this.#syncCounter();
        }
    }

    loadWorkspace() {
        const isDemoUser = this.#currentUserKey === DEMO_EMAIL;
        try {
            const raw = localStorage.getItem(this.#getWorkspaceKey());
            if (!raw) {
                const initialBoard = isDemoUser
                    ? KanbanStore.createDemoWorkspace()
                    : KanbanStore.createEmptyWorkspace();
                localStorage.setItem(this.#getWorkspaceKey(), JSON.stringify(initialBoard));
                return initialBoard;
            }
            const parsed = JSON.parse(raw);
            if (!parsed || !Array.isArray(parsed.boards) || parsed.boards.length === 0) {
                return isDemoUser
                    ? KanbanStore.createDemoWorkspace()
                    : KanbanStore.createEmptyWorkspace();
            }
            if (isDemoUser && !parsed.isDemoSeeded) {
                const demoBoard = KanbanStore.createDemoWorkspace();
                localStorage.setItem(this.#getWorkspaceKey(), JSON.stringify(demoBoard));
                return demoBoard;
            }
            return parsed;
        } catch (error) {
            return isDemoUser
                ? KanbanStore.createDemoWorkspace()
                : KanbanStore.createEmptyWorkspace();
        }
    }

    saveWorkspace() {
        try {
            localStorage.setItem(this.#getWorkspaceKey(), JSON.stringify(this.#state));
            return true;
        } catch (error) {
            return false;
        }
    }

    resetToDemo() {
        this.#state = KanbanStore.createDemoWorkspace();
        this.#syncCounter();
        this.saveWorkspace();
        return this.#state;
    }

    getState() {
        return this.#state;
    }

    getActiveBoard() {
        const found = this.#state.boards.find((board) => board.id === this.#state.activeBoardId);
        if (found) {
            return found;
        }
        this.#state.activeBoardId = this.#state.boards[0].id;
        return this.#state.boards[0];
    }

    setActiveBoard(boardId) {
        const exists = this.#state.boards.some((board) => board.id === boardId);
        if (exists) {
            this.#state.activeBoardId = boardId;
            this.saveWorkspace();
        }
    }

    addBoard(title, icon) {
        const newBoard = {
            id: KanbanStore.generateId("board"),
            title,
            icon,
            columns: [
                new KanbanColumn(KanbanStore.generateId("col"), "Rejalashtirilgan", "#6366F1", []),
                new KanbanColumn(KanbanStore.generateId("col"), "Jarayonda", "#06B6D4", []),
                new KanbanColumn(KanbanStore.generateId("col"), "Tekshiruvda", "#F59E0B", []),
                new KanbanColumn(KanbanStore.generateId("col"), "Bajarildi", "#10B981", [])
            ]
        };
        this.#state.boards = [...this.#state.boards, newBoard];
        this.#state.activeBoardId = newBoard.id;
        this.saveWorkspace();
        return newBoard;
    }

    updateBoard(boardId, title, icon) {
        const board = this.#state.boards.find((item) => item.id === boardId);
        if (!board) {
            throw new Error("Doska topilmadi!");
        }
        board.title = title;
        board.icon = icon;
        this.saveWorkspace();
    }

    deleteBoard(boardId) {
        if (this.#state.boards.length <= 1) {
            throw new Error("Kamida bitta loyiha doskasi qolishi kerak!");
        }
        this.#state.boards = this.#state.boards.filter((board) => board.id !== boardId);
        if (this.#state.activeBoardId === boardId) {
            this.#state.activeBoardId = this.#state.boards[0].id;
        }
        this.saveWorkspace();
    }

    addColumn(title, color) {
        const board = this.getActiveBoard();
        const newCol = new KanbanColumn(KanbanStore.generateId("col"), title, color, []);
        board.columns = [...board.columns, newCol];
        this.saveWorkspace();
        return newCol;
    }

    updateColumn(colId, title, color) {
        const board = this.getActiveBoard();
        const col = board.columns.find((item) => item.id === colId);
        if (!col) {
            throw new Error("Ustun topilmadi!");
        }
        col.title = title;
        col.color = color;
        this.saveWorkspace();
    }

    deleteColumn(colId) {
        const board = this.getActiveBoard();
        board.columns = board.columns.filter((col) => col.id !== colId);
        this.saveWorkspace();
    }

    addTask(colId, payload) {
        const { title, description, priority, tag, dueDate } = payload;
        const board = this.getActiveBoard();
        const col = board.columns.find((item) => item.id === colId);
        if (!col) {
            throw new Error("Tanlangan ustun topilmadi!");
        }
        const task = new TaskCard(
            KanbanStore.generateId("task"),
            title,
            description,
            priority,
            tag,
            dueDate
        );
        col.tasks = [...col.tasks, task];
        this.saveWorkspace();
        return task;
    }

    updateTask(taskId, targetColId, payload) {
        const { title, description, priority, tag, dueDate } = payload;
        const board = this.getActiveBoard();
        let currentCol = null;
        let currentTask = null;

        for (const col of board.columns) {
            const found = col.tasks.find((item) => item.id === taskId);
            if (found) {
                currentCol = col;
                currentTask = found;
                break;
            }
        }

        if (!currentTask || !currentCol) {
            throw new Error("Vazifa topilmadi!");
        }

        currentTask.title = title;
        currentTask.description = description;
        currentTask.priority = priority;
        currentTask.tag = tag;
        currentTask.dueDate = dueDate;

        if (currentCol.id !== targetColId) {
            currentCol.tasks = currentCol.tasks.filter((item) => item.id !== taskId);
            const destination = board.columns.find((col) => col.id === targetColId);
            if (destination) {
                destination.tasks = [...destination.tasks, currentTask];
            }
        }

        this.saveWorkspace();
    }

    deleteTask(colId, taskId) {
        const board = this.getActiveBoard();
        const col = board.columns.find((item) => item.id === colId);
        if (!col) {
            return;
        }
        col.tasks = col.tasks.filter((task) => task.id !== taskId);
        this.saveWorkspace();
    }

    moveTask(taskId, fromColId, toColId, beforeTaskId) {
        const board = this.getActiveBoard();
        const fromCol = board.columns.find((col) => col.id === fromColId);
        const toCol = board.columns.find((col) => col.id === toColId);
        if (!fromCol || !toCol) {
            return;
        }

        const taskIndex = fromCol.tasks.findIndex((task) => task.id === taskId);
        if (taskIndex === -1) {
            return;
        }

        const [movedTask] = fromCol.tasks.splice(taskIndex, 1);

        if (!beforeTaskId) {
            toCol.tasks.push(movedTask);
        } else {
            const targetIndex = toCol.tasks.findIndex((task) => task.id === beforeTaskId);
            if (targetIndex === -1) {
                toCol.tasks.push(movedTask);
            } else {
                toCol.tasks.splice(targetIndex, 0, movedTask);
            }
        }

        this.saveWorkspace();
    }

    shiftTaskColumn(taskId, fromColId, direction) {
        const board = this.getActiveBoard();
        const currentIndex = board.columns.findIndex((col) => col.id === fromColId);
        const nextIndex = currentIndex + direction;
        if (currentIndex === -1 || nextIndex < 0 || nextIndex >= board.columns.length) {
            return false;
        }
        const targetCol = board.columns[nextIndex];
        this.moveTask(taskId, fromColId, targetCol.id, null);
        return true;
    }

    getUsers() {
        try {
            const raw = localStorage.getItem(this.#usersKey);
            return raw ? JSON.parse(raw) : [];
        } catch (error) {
            return [];
        }
    }

    saveUsers(users) {
        try {
            localStorage.setItem(this.#usersKey, JSON.stringify(users));
        } catch (error) {
            return false;
        }
        return true;
    }

    getSession() {
        try {
            const raw = localStorage.getItem(this.#sessionKey);
            return raw ? JSON.parse(raw) : null;
        } catch (error) {
            return null;
        }
    }

    saveSession(user) {
        try {
            localStorage.setItem(this.#sessionKey, JSON.stringify(user));
        } catch (error) {
            return false;
        }
        return true;
    }

    clearSession() {
        localStorage.removeItem(this.#sessionKey);
    }

    getTheme() {
        return localStorage.getItem(this.#themeKey) || "dark";
    }

    saveTheme(theme) {
        localStorage.setItem(this.#themeKey, theme);
    }
}

class KanbanApp {
    constructor() {
        this.store = new KanbanStore();
        this.authMode = "login";
        this.googleInitialized = false;
        this.isLaunching = false;
        this.searchQuery = "";
        this.priorityFilter = "all";
        this.selectedColColor = "#6366F1";
        this.selectedBoardIcon = "fa-rocket";
        this.draggedTaskId = null;
        this.draggedFromColId = null;
        this.dropHandled = false;
        this.pendingConfirmAction = null;

        this.cacheDom();
        this.applyTheme(this.store.getTheme());
        this.bindEvents();
        this.initSession();
    }

    cacheDom() {
        this.faviconEl = document.getElementById("dynamicFavicon");
        this.authScreen = document.getElementById("authScreen");
        this.loadingScreen = document.getElementById("loadingScreen");
        this.appShell = document.getElementById("appShell");

        this.tabLogin = document.getElementById("tabLogin");
        this.tabSignup = document.getElementById("tabSignup");
        this.authTabIndicator = document.getElementById("authTabIndicator");
        this.authForm = document.getElementById("authForm");
        this.authFirstName = document.getElementById("authFirstName");
        this.authLastName = document.getElementById("authLastName");
        this.authEmail = document.getElementById("authEmail");
        this.authPassword = document.getElementById("authPassword");
        this.authConfirmPassword = document.getElementById("authConfirmPassword");
        this.confirmPasswordGroup = document.getElementById("confirmPasswordGroup");
        this.togglePasswordBtn = document.getElementById("togglePasswordBtn");
        this.toggleConfirmBtn = document.getElementById("toggleConfirmBtn");
        this.authError = document.getElementById("authError");
        this.authErrorText = document.getElementById("authErrorText");
        this.authSubmitText = document.getElementById("authSubmitText");
        this.authThemeToggle = document.getElementById("authThemeToggle");
        this.googleLoginBtn = document.getElementById("googleLoginBtn");

        this.socialAuthModal = document.getElementById("socialAuthModal");
        this.realProviderWrap = document.getElementById("realProviderWrap");
        this.realProviderHint = document.getElementById("realProviderHint");
        this.realProviderContainer = document.getElementById("realProviderContainer");
        this.socialAuthForm = document.getElementById("socialAuthForm");
        this.socialFirstName = document.getElementById("socialFirstName");
        this.socialLastName = document.getElementById("socialLastName");
        this.socialHandleInput = document.getElementById("socialHandleInput");
        this.socialFormError = document.getElementById("socialFormError");
        this.socialFormErrorText = document.getElementById("socialFormErrorText");

        this.loaderGreeting = document.getElementById("loaderGreeting");
        this.loaderStatusText = document.getElementById("loaderStatusText");
        this.loaderProgressFill = document.getElementById("loaderProgressFill");
        this.loaderPercent = document.getElementById("loaderPercent");
        this.loaderSteps = [
            document.getElementById("loaderStep1"),
            document.getElementById("loaderStep2"),
            document.getElementById("loaderStep3"),
            document.getElementById("loaderStep4")
        ];

        this.sidebar = document.getElementById("sidebar");
        this.sidebarOverlay = document.getElementById("sidebarOverlay");
        this.mobileMenuBtn = document.getElementById("mobileMenuBtn");
        this.closeSidebarBtn = document.getElementById("closeSidebarBtn");
        this.sidebarAvatar = document.getElementById("sidebarAvatar");
        this.sidebarUserName = document.getElementById("sidebarUserName");
        this.sidebarUserEmail = document.getElementById("sidebarUserEmail");
        this.boardList = document.getElementById("boardList");
        this.addBoardBtn = document.getElementById("addBoardBtn");
        this.statTotal = document.getElementById("statTotal");
        this.statHigh = document.getElementById("statHigh");
        this.statDone = document.getElementById("statDone");
        this.statProgressText = document.getElementById("statProgressText");
        this.statProgressFill = document.getElementById("statProgressFill");
        this.exportJsonBtn = document.getElementById("exportJsonBtn");
        this.resetDemoBtn = document.getElementById("resetDemoBtn");
        this.logoutBtn = document.getElementById("logoutBtn");

        this.headerGreeting = document.getElementById("headerGreeting");
        this.activeBoardTitle = document.getElementById("activeBoardTitle");
        this.saveStatusBadge = document.getElementById("saveStatusBadge");
        this.searchInput = document.getElementById("searchInput");
        this.clearSearchBtn = document.getElementById("clearSearchBtn");
        this.filterButtons = document.querySelectorAll(".filter-pill");
        this.manualSaveBtn = document.getElementById("manualSaveBtn");
        this.themeToggleBtn = document.getElementById("themeToggleBtn");
        this.addColumnHeaderBtn = document.getElementById("addColumnHeaderBtn");
        this.addTaskHeaderBtn = document.getElementById("addTaskHeaderBtn");
        this.kanbanBoard = document.getElementById("kanbanBoard");

        this.taskModal = document.getElementById("taskModal");
        this.taskModalTitle = document.getElementById("taskModalTitle");
        this.taskForm = document.getElementById("taskForm");
        this.taskEditId = document.getElementById("taskEditId");
        this.taskTitleInput = document.getElementById("taskTitleInput");
        this.taskDescInput = document.getElementById("taskDescInput");
        this.taskColumnSelect = document.getElementById("taskColumnSelect");
        this.taskPrioritySelect = document.getElementById("taskPrioritySelect");
        this.taskTagSelect = document.getElementById("taskTagSelect");
        this.taskDueInput = document.getElementById("taskDueInput");
        this.taskFormError = document.getElementById("taskFormError");
        this.taskFormErrorText = document.getElementById("taskFormErrorText");

        this.columnModal = document.getElementById("columnModal");
        this.columnModalTitle = document.getElementById("columnModalTitle");
        this.columnForm = document.getElementById("columnForm");
        this.columnEditId = document.getElementById("columnEditId");
        this.columnTitleInput = document.getElementById("columnTitleInput");
        this.columnSwatches = document.querySelectorAll(".swatch-btn");
        this.columnFormError = document.getElementById("columnFormError");
        this.columnFormErrorText = document.getElementById("columnFormErrorText");

        this.boardModal = document.getElementById("boardModal");
        this.boardModalTitle = document.getElementById("boardModalTitle");
        this.boardForm = document.getElementById("boardForm");
        this.boardEditId = document.getElementById("boardEditId");
        this.boardTitleInput = document.getElementById("boardTitleInput");
        this.boardIconChoices = document.querySelectorAll(".icon-choice");
        this.boardFormError = document.getElementById("boardFormError");
        this.boardFormErrorText = document.getElementById("boardFormErrorText");

        this.confirmModal = document.getElementById("confirmModal");
        this.confirmTitle = document.getElementById("confirmTitle");
        this.confirmMessage = document.getElementById("confirmMessage");
        this.confirmOkBtn = document.getElementById("confirmOkBtn");
        this.toastContainer = document.getElementById("toastContainer");
    }

    parseJwt(token) {
        const base64Url = token.split(".")[1];
        const base64 = base64Url.replaceAll("-", "+").replaceAll("_", "/");
        const binary = atob(base64);
        let encoded = "";
        for (let i = 0; i < binary.length; i++) {
            const hex = binary.charCodeAt(i).toString(16).padStart(2, "0");
            encoded += `%${hex}`;
        }
        return JSON.parse(decodeURIComponent(encoded));
    }

    handleRealGoogleResponse(response) {
        try {
            if (!response || !response.credential) {
                throw new Error("Google ma‘lumotlarini olishda xatolik yuz berdi.");
            }
            const payload = this.parseJwt(response.credential);
            const user = {
                firstName: this.capitalizeWord(payload.given_name || payload.name || "User"),
                lastName: this.capitalizeWord(payload.family_name || ""),
                email: (payload.email || "google-user@gmail.com").toLowerCase(),
                avatarUrl: payload.picture || "",
                provider: "google"
            };
            this.closeModal(this.socialAuthModal);
            this.completeGoogleLogin(user);
        } catch (error) {
            this.showToast(error.message, "error");
        }
    }

    async completeGoogleLogin(user) {
        const users = this.store.getUsers();
        const existing = users.find((item) => item.email === user.email);
        const isFirstTime = !existing;
        if (isFirstTime) {
            this.store.saveUsers([...users, user]);
        }
        this.store.setCurrentUser(user.email, isFirstTime);
        await this.launchWorkspaceWithLoader(user);
    }

    openGoogleModal() {
        this.socialFormError.classList.add("hidden");
        this.socialAuthForm.reset();
        this.realProviderContainer.innerHTML = "";
        this.realProviderWrap.classList.add("hidden");

        const hasGoogleId = GOOGLE_CLIENT_ID.trim() !== "";
        const hasGoogleSdk = typeof window.google !== "undefined" && window.google.accounts && window.google.accounts.id;

        if (hasGoogleId && hasGoogleSdk) {
            this.realProviderWrap.classList.remove("hidden");
            this.realProviderHint.textContent = "Rasmiy Google hisobingiz bilan 1 bosishda kiring:";
            if (!this.googleInitialized) {
                window.google.accounts.id.initialize({
                    client_id: GOOGLE_CLIENT_ID,
                    callback: (res) => this.handleRealGoogleResponse(res)
                });
                this.googleInitialized = true;
            }
            window.google.accounts.id.renderButton(this.realProviderContainer, {
                theme: document.documentElement.getAttribute("data-theme") === "dark" ? "filled_black" : "outline",
                size: "large",
                width: 320,
                shape: "pill"
            });
        }

        this.socialAuthModal.classList.remove("hidden");
        this.socialFirstName.focus();
    }

    async handleGoogleFallbackSubmit(event) {
        event.preventDefault();
        if (this.isLaunching) {
            return;
        }
        this.socialFormError.classList.add("hidden");

        try {
            const firstName = this.socialFirstName.value.trim();
            const lastName = this.socialLastName.value.trim();
            const email = this.socialHandleInput.value.trim().toLowerCase();

            if (firstName.length < 2) {
                throw new Error("Iltimos, kamida 2 ta harfdan iborat ismingizni kiriting.");
            }
            if (!email.includes("@") || !email.includes(".") || email.startsWith("@") || email.endsWith(".")) {
                throw new Error("To‘g‘ri Google email manzilini kiriting (masalan: ali@gmail.com).");
            }

            const user = {
                firstName: this.capitalizeWord(firstName),
                lastName: this.capitalizeWord(lastName),
                email,
                avatarUrl: "",
                provider: "google"
            };

            this.closeModal(this.socialAuthModal);
            await this.completeGoogleLogin(user);
        } catch (error) {
            this.socialFormErrorText.textContent = error.message;
            this.socialFormError.classList.remove("hidden");
        }
    }

    bindEvents() {
        this.tabLogin.addEventListener("click", () => this.switchAuthTab("login"));
        this.tabSignup.addEventListener("click", () => this.switchAuthTab("signup"));
        this.authForm.addEventListener("submit", (event) => this.handleAuthSubmit(event));

        this.googleLoginBtn.addEventListener("click", () => this.openGoogleModal());
        document.getElementById("closeSocialModal").addEventListener("click", () => this.closeModal(this.socialAuthModal));
        document.getElementById("cancelSocialBtn").addEventListener("click", () => this.closeModal(this.socialAuthModal));
        this.socialAuthForm.addEventListener("submit", (event) => this.handleGoogleFallbackSubmit(event));

        this.togglePasswordBtn.addEventListener("click", () => {
            this.togglePasswordVisibility(this.authPassword, this.togglePasswordBtn);
        });
        this.toggleConfirmBtn.addEventListener("click", () => {
            this.togglePasswordVisibility(this.authConfirmPassword, this.toggleConfirmBtn);
        });

        this.authThemeToggle.addEventListener("click", () => this.toggleTheme());
        this.themeToggleBtn.addEventListener("click", () => this.toggleTheme());

        this.mobileMenuBtn.addEventListener("click", () => this.toggleSidebar(true));
        this.closeSidebarBtn.addEventListener("click", () => this.toggleSidebar(false));
        this.sidebarOverlay.addEventListener("click", () => this.toggleSidebar(false));

        this.searchInput.addEventListener("input", () => {
            this.searchQuery = this.searchInput.value.trim().toLowerCase();
            this.clearSearchBtn.classList.toggle("hidden", this.searchQuery === "");
            this.renderBoard();
        });

        this.clearSearchBtn.addEventListener("click", () => {
            this.searchInput.value = "";
            this.searchQuery = "";
            this.clearSearchBtn.classList.add("hidden");
            this.renderBoard();
        });

        this.filterButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                this.filterButtons.forEach((item) => item.classList.remove("active"));
                btn.classList.add("active");
                this.priorityFilter = btn.getAttribute("data-filter");
                this.renderBoard();
            });
        });

        this.manualSaveBtn.addEventListener("click", () => {
            this.store.saveWorkspace();
            this.pulseSaved();
            this.showToast("Barcha doskalar xavfsiz saqlandi!", "success");
        });

        this.addBoardBtn.addEventListener("click", () => this.openBoardModal(null));
        this.addColumnHeaderBtn.addEventListener("click", () => this.openColumnModal(null));
        this.addTaskHeaderBtn.addEventListener("click", () => this.openTaskModal(null, null));

        this.exportJsonBtn.addEventListener("click", () => this.exportWorkspaceJson());
        this.resetDemoBtn.addEventListener("click", () => {
            this.openConfirmModal(
                "Namuna ma‘lumotlarni tiklash",
                "Hozirgi doskalar o‘rniga 24 ta tayyor namuna vazifa yuklanadi. Davom etasizmi?",
                () => {
                    this.store.resetToDemo();
                    this.renderAll();
                    this.showToast("24 ta namuna vazifa yuklandi", "info");
                }
            );
        });

        this.logoutBtn.addEventListener("click", () => this.handleLogout());

        document.getElementById("closeTaskModal").addEventListener("click", () => this.closeModal(this.taskModal));
        document.getElementById("cancelTaskBtn").addEventListener("click", () => this.closeModal(this.taskModal));
        this.taskForm.addEventListener("submit", (event) => this.handleTaskSubmit(event));

        document.getElementById("closeColumnModal").addEventListener("click", () => this.closeModal(this.columnModal));
        document.getElementById("cancelColumnBtn").addEventListener("click", () => this.closeModal(this.columnModal));
        this.columnForm.addEventListener("submit", (event) => this.handleColumnSubmit(event));

        this.columnSwatches.forEach((swatch) => {
            swatch.addEventListener("click", () => {
                this.columnSwatches.forEach((item) => item.classList.remove("active"));
                swatch.classList.add("active");
                this.selectedColColor = swatch.getAttribute("data-color");
            });
        });

        document.getElementById("closeBoardModal").addEventListener("click", () => this.closeModal(this.boardModal));
        document.getElementById("cancelBoardBtn").addEventListener("click", () => this.closeModal(this.boardModal));
        this.boardForm.addEventListener("submit", (event) => this.handleBoardSubmit(event));

        this.boardIconChoices.forEach((choice) => {
            choice.addEventListener("click", () => {
                this.boardIconChoices.forEach((item) => item.classList.remove("active"));
                choice.classList.add("active");
                this.selectedBoardIcon = choice.getAttribute("data-icon");
            });
        });

        document.getElementById("closeConfirmModal").addEventListener("click", () => this.closeModal(this.confirmModal));
        document.getElementById("confirmCancelBtn").addEventListener("click", () => this.closeModal(this.confirmModal));
        this.confirmOkBtn.addEventListener("click", () => {
            const action = this.pendingConfirmAction;
            this.pendingConfirmAction = null;
            this.closeModal(this.confirmModal);
            if (action) {
                action();
            }
        });

        const modals = [this.taskModal, this.columnModal, this.boardModal, this.confirmModal, this.socialAuthModal];
        modals.forEach((modal) => {
            modal.addEventListener("click", (event) => {
                if (event.target === modal) {
                    this.closeModal(modal);
                }
            });
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                modals.forEach((modal) => this.closeModal(modal));
                this.toggleSidebar(false);
            }
        });
    }

    initSession() {
        const session = this.store.getSession();
        if (session && session.firstName && session.email) {
            this.store.setCurrentUser(session.email, false);
            this.populateUserUI(session);
            this.authScreen.classList.add("hidden");
            this.appShell.classList.remove("hidden");
            this.renderAll();
        } else {
            this.authScreen.classList.remove("hidden");
            this.appShell.classList.add("hidden");
        }
    }

    wait(ms) {
        return new Promise((resolve) => {
            setTimeout(resolve, ms);
        });
    }

    capitalizeWord(text) {
        const clean = String(text || "").trim();
        if (clean === "") {
            return "";
        }
        return clean.charAt(0).toUpperCase() + clean.slice(1);
    }

    formatFullName(firstName, lastName) {
        const first = this.capitalizeWord(firstName);
        const last = this.capitalizeWord(lastName);
        if (last !== "") {
            return `${first} ${last}`;
        }
        return first;
    }

    getInitials(firstName, lastName) {
        const firstChar = String(firstName || "").trim().charAt(0).toUpperCase();
        const lastChar = String(lastName || "").trim().charAt(0).toUpperCase();
        if (lastChar !== "") {
            return `${firstChar}${lastChar}`;
        }
        return firstChar || "U";
    }

    escapeHtml(value) {
        return String(value)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    }

    switchAuthTab(mode) {
        this.authMode = mode;
        this.authError.classList.add("hidden");
        if (mode === "signup") {
            this.tabLogin.classList.remove("active");
            this.tabSignup.classList.add("active");
            this.authTabIndicator.classList.add("signup-mode");
            this.confirmPasswordGroup.classList.remove("hidden");
            this.authSubmitText.textContent = "Hisob yaratish va kirish";
        } else {
            this.tabSignup.classList.remove("active");
            this.tabLogin.classList.add("active");
            this.authTabIndicator.classList.remove("signup-mode");
            this.confirmPasswordGroup.classList.add("hidden");
            this.authSubmitText.textContent = "Ish maydoniga kirish";
        }
    }

    togglePasswordVisibility(inputEl, btnEl) {
        const icon = btnEl.querySelector("i");
        if (inputEl.getAttribute("type") === "password") {
            inputEl.setAttribute("type", "text");
            icon.classList.remove("fa-eye");
            icon.classList.add("fa-eye-slash");
        } else {
            inputEl.setAttribute("type", "password");
            icon.classList.remove("fa-eye-slash");
            icon.classList.add("fa-eye");
        }
    }

    async handleAuthSubmit(event) {
        event.preventDefault();
        if (this.isLaunching) {
            return;
        }
        this.authError.classList.add("hidden");

        try {
            const firstName = this.authFirstName.value.trim();
            const lastName = this.authLastName.value.trim();
            const email = this.authEmail.value.trim().toLowerCase();
            const password = this.authPassword.value;
            const confirmPassword = this.authConfirmPassword.value;

            if (firstName.length < 2) {
                throw new Error("Iltimos, kamida 2 ta harfdan iborat ismingizni kiriting.");
            }
            if (!email.includes("@") || !email.includes(".") || email.startsWith("@") || email.endsWith(".")) {
                throw new Error("To‘g‘ri email manzilini kiriting (masalan: ali@mail.uz).");
            }
            if (password.length < 6) {
                throw new Error("Parol kamida 6 ta belgidan iborat bo‘lishi kerak.");
            }

            const users = this.store.getUsers();
            const existingUser = users.find((item) => item.email === email);

            if (this.authMode === "signup") {
                if (password !== confirmPassword) {
                    throw new Error("Tasdiqlash paroli mos kelmadi.");
                }
                if (existingUser) {
                    throw new Error("Bu email allaqachon ro‘yxatdan o‘tgan. Kirish bo‘limidan foydalaning.");
                }
                const newUser = {
                    firstName: this.capitalizeWord(firstName),
                    lastName: this.capitalizeWord(lastName),
                    email,
                    password,
                    avatarUrl: "",
                    provider: "email"
                };
                this.store.saveUsers([...users, newUser]);
                this.store.setCurrentUser(newUser.email, true);
                await this.launchWorkspaceWithLoader(newUser);
            } else {
                if (existingUser && existingUser.password && existingUser.password !== password) {
                    throw new Error("Parol noto‘g‘ri kiritildi.");
                }
                const activeUser = {
                    firstName: this.capitalizeWord(firstName),
                    lastName: this.capitalizeWord(lastName),
                    email,
                    avatarUrl: "",
                    provider: "email"
                };
                const isFirstLogin = !existingUser;
                if (isFirstLogin) {
                    this.store.saveUsers([...users, { ...activeUser, password }]);
                }
                this.store.setCurrentUser(activeUser.email, isFirstLogin);
                await this.launchWorkspaceWithLoader(activeUser);
            }
        } catch (error) {
            this.isLaunching = false;
            this.authErrorText.textContent = error.message;
            this.authError.classList.remove("hidden");
        }
    }

    async launchWorkspaceWithLoader(user) {
        this.isLaunching = true;
        const displayName = this.formatFullName(user.firstName, user.lastName);
        this.store.saveSession(user);
        this.populateUserUI(user);

        this.authScreen.classList.add("hidden");
        this.loadingScreen.classList.remove("hidden", "fade-out");

        this.loaderGreeting.textContent = `Hello, ${displayName}`;
        this.loaderProgressFill.style.width = "0%";
        this.loaderPercent.textContent = "0%";

        this.loaderSteps.forEach((stepEl) => {
            stepEl.classList.remove("active", "done");
            const icon = stepEl.querySelector("i");
            icon.className = "fa-regular fa-circle";
        });

        const providerLabel = user.provider === "google" ? "Google hisobi" : "Foydalanuvchi profili";

        const stages = [
            { percent: 25, text: `${providerLabel} va ruxsatlar tasdiqlanmoqda...`, delay: 520 },
            { percent: 58, text: "Loyiha doskalari va ustunlar tayyorlanmoqda...", delay: 560 },
            { percent: 86, text: "Drag & Drop va saqlash tizimi sozlanmoqda...", delay: 520 },
            { percent: 100, text: `Xush kelibsiz, ${displayName}! Ish maydoni tayyor.`, delay: 480 }
        ];

        for (let i = 0; i < stages.length; i++) {
            const { percent, text, delay } = stages[i];
            const currentStep = this.loaderSteps[i];
            const currentIcon = currentStep.querySelector("i");

            currentStep.classList.add("active");
            currentIcon.className = "fa-solid fa-circle-notch fa-spin";
            this.loaderStatusText.textContent = text;
            this.loaderProgressFill.style.width = `${percent}%`;
            this.loaderPercent.textContent = `${percent}%`;

            await this.wait(delay);

            currentStep.classList.remove("active");
            currentStep.classList.add("done");
            currentIcon.className = "fa-solid fa-circle-check";
        }

        this.loadingScreen.classList.add("fade-out");
        await this.wait(520);

        this.loadingScreen.classList.add("hidden");
        this.loadingScreen.classList.remove("fade-out");
        this.appShell.classList.remove("hidden");
        this.isLaunching = false;

        this.renderAll();
        this.showToast(`Hello, ${displayName}! Ish maydoniga xush kelibsiz.`, "success");
    }

    populateUserUI(user) {
        const displayName = this.formatFullName(user.firstName, user.lastName);
        this.headerGreeting.textContent = `Hello, ${displayName}`;
        this.sidebarUserName.textContent = displayName;
        this.sidebarUserEmail.textContent = user.email;
        if (user.avatarUrl) {
            this.sidebarAvatar.innerHTML = `<img src="${this.escapeHtml(user.avatarUrl)}" alt="${this.escapeHtml(displayName)}">`;
        } else {
            this.sidebarAvatar.textContent = this.getInitials(user.firstName, user.lastName);
        }
    }

    handleLogout() {
        this.store.clearSession();
        this.toggleSidebar(false);
        this.appShell.classList.add("hidden");
        this.authForm.reset();
        this.authError.classList.add("hidden");
        this.authPassword.setAttribute("type", "password");
        this.authConfirmPassword.setAttribute("type", "password");
        this.togglePasswordBtn.querySelector("i").className = "fa-solid fa-eye";
        this.toggleConfirmBtn.querySelector("i").className = "fa-solid fa-eye";
        this.switchAuthTab("login");
        this.authScreen.classList.remove("hidden");
        this.showToast("Tizimdan muvaffaqiyatli chiqdingiz", "info");
    }

    toggleTheme() {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        this.applyTheme(next);
        this.store.saveTheme(next);
    }

    applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        const iconClass = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
        this.authThemeToggle.querySelector("i").className = iconClass;
        this.themeToggleBtn.querySelector("i").className = iconClass;
        this.updateFavicon(theme);
    }

    updateFavicon(theme) {
        if (!this.faviconEl) {
            return;
        }
        const canvas = document.createElement("canvas");
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
            return;
        }

        const grad = ctx.createLinearGradient(0, 0, 64, 64);
        if (theme === "dark") {
            grad.addColorStop(0, "#6366F1");
            grad.addColorStop(0.55, "#8B5CF6");
            grad.addColorStop(1, "#06B6D4");
        } else {
            grad.addColorStop(0, "#0F172A");
            grad.addColorStop(1, "#1E293B");
        }

        const drawBox = (x, y, w, h, r) => {
            ctx.beginPath();
            if (typeof ctx.roundRect === "function") {
                ctx.roundRect(x, y, w, h, r);
            } else {
                ctx.rect(x, y, w, h);
            }
            ctx.fill();
        };

        ctx.fillStyle = grad;
        drawBox(4, 4, 56, 56, 15);

        ctx.fillStyle = theme === "dark" ? "#FFFFFF" : "#818CF8";
        drawBox(14, 15, 10, 34, 4);
        ctx.fillStyle = theme === "dark" ? "#FFFFFF" : "#38BDF8";
        drawBox(27, 15, 10, 23, 4);
        ctx.fillStyle = theme === "dark" ? "#FFFFFF" : "#34D399";
        drawBox(40, 15, 10, 30, 4);

        this.faviconEl.setAttribute("type", "image/png");
        this.faviconEl.setAttribute("href", canvas.toDataURL("image/png"));
    }

    toggleSidebar(open) {
        this.sidebar.classList.toggle("open", open);
        this.sidebarOverlay.classList.toggle("hidden", !open);
    }

    renderAll() {
        this.renderSidebarBoards();
        this.renderBoard();
        this.renderStats();
    }

    renderSidebarBoards() {
        const { boards, activeBoardId } = this.store.getState();
        this.boardList.innerHTML = "";

        boards.forEach((board) => {
            const totalTasks = board.columns.reduce((sum, col) => sum + col.tasks.length, 0);
            const li = document.createElement("li");
            li.className = board.id === activeBoardId ? "board-item active" : "board-item";

            li.innerHTML = `
                <i class="fa-solid ${this.escapeHtml(board.icon)} board-item-icon"></i>
                <span class="board-item-name">${this.escapeHtml(board.title)}</span>
                <span class="board-count">${totalTasks}</span>
                <div class="board-item-actions">
                    <button class="tiny-icon-btn edit-board-btn" type="button" title="Tahrirlash">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button class="tiny-icon-btn danger delete-board-btn" type="button" title="O‘chirish">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;

            li.addEventListener("click", (event) => {
                if (event.target.closest(".board-item-actions")) {
                    return;
                }
                this.store.setActiveBoard(board.id);
                this.toggleSidebar(false);
                this.renderAll();
            });

            li.querySelector(".edit-board-btn").addEventListener("click", (event) => {
                event.stopPropagation();
                this.openBoardModal(board);
            });

            li.querySelector(".delete-board-btn").addEventListener("click", (event) => {
                event.stopPropagation();
                this.openConfirmModal(
                    "Doskani o‘chirish",
                    `"${board.title}" doskasi va undagi barcha vazifalar o‘chiriladi. Tasdiqlaysizmi?`,
                    () => {
                        try {
                            this.store.deleteBoard(board.id);
                            this.renderAll();
                            this.showToast("Doska o‘chirildi", "warning");
                        } catch (error) {
                            this.showToast(error.message, "error");
                        }
                    }
                );
            });

            this.boardList.appendChild(li);
        });
    }

    renderStats() {
        const board = this.store.getActiveBoard();
        const allTasks = board.columns.reduce((acc, col) => [...acc, ...col.tasks], []);
        const total = allTasks.length;
        const highCount = allTasks.filter((task) => task.priority === "high").length;

        const lastColumn = board.columns.length > 0 ? board.columns[board.columns.length - 1] : null;
        const doneCount = lastColumn ? lastColumn.tasks.length : 0;
        const percent = total === 0 ? 0 : Math.round((doneCount / total) * 100);

        this.statTotal.textContent = String(total);
        this.statHigh.textContent = String(highCount);
        this.statDone.textContent = String(doneCount);
        this.statProgressText.textContent = `${percent}%`;
        this.statProgressFill.style.width = `${percent}%`;
    }

    getPriorityMeta(priority) {
        switch (priority) {
            case "high":
                return { label: "High", cls: "priority-high", icon: "fa-fire" };
            case "medium":
                return { label: "Medium", cls: "priority-medium", icon: "fa-bolt" };
            default:
                return { label: "Low", cls: "priority-low", icon: "fa-leaf" };
        }
    }

    renderBoard() {
        const board = this.store.getActiveBoard();
        this.activeBoardTitle.textContent = board.title;
        this.kanbanBoard.innerHTML = "";

        board.columns.forEach((column, colIndex) => {
            const colEl = document.createElement("section");
            colEl.className = "kanban-column";
            colEl.setAttribute("data-col-id", column.id);

            const filteredTasks = column.tasks.filter((task) => {
                const matchesPriority = this.priorityFilter === "all" || task.priority === this.priorityFilter;
                const matchesSearch =
                    this.searchQuery === "" ||
                    task.title.toLowerCase().includes(this.searchQuery) ||
                    task.description.toLowerCase().includes(this.searchQuery) ||
                    task.tag.toLowerCase().includes(this.searchQuery);
                return matchesPriority && matchesSearch;
            });

            colEl.innerHTML = `
                <div class="column-header">
                    <div class="column-title-group">
                        <span class="column-dot" style="background:${this.escapeHtml(column.color)}; color:${this.escapeHtml(column.color)}"></span>
                        <h2 class="column-title">${this.escapeHtml(column.title)}</h2>
                        <span class="column-count">${filteredTasks.length}</span>
                    </div>
                    <div class="column-actions">
                        <button class="tiny-icon-btn col-add-btn" type="button" title="Vazifa qo‘shish">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                        <button class="tiny-icon-btn col-edit-btn" type="button" title="Ustunni tahrirlash">
                            <i class="fa-solid fa-pen"></i>
                        </button>
                        <button class="tiny-icon-btn danger col-del-btn" type="button" title="Ustunni o‘chirish">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="column-cards" data-col-id="${this.escapeHtml(column.id)}"></div>
                <div class="column-footer">
                    <button class="add-card-inline" type="button">
                        <i class="fa-solid fa-plus"></i>
                        <span>Vazifa qo‘shish</span>
                    </button>
                </div>
            `;

            colEl.querySelector(".col-add-btn").addEventListener("click", () => this.openTaskModal(null, column.id));
            colEl.querySelector(".add-card-inline").addEventListener("click", () => this.openTaskModal(null, column.id));
            colEl.querySelector(".col-edit-btn").addEventListener("click", () => this.openColumnModal(column));
            colEl.querySelector(".col-del-btn").addEventListener("click", () => {
                this.openConfirmModal(
                    "Ustunni o‘chirish",
                    `"${column.title}" ustuni va undagi ${column.tasks.length} ta vazifa o‘chiriladi. Davom etasizmi?`,
                    () => {
                        this.store.deleteColumn(column.id);
                        this.renderAll();
                        this.pulseSaved();
                        this.showToast("Ustun o‘chirildi", "warning");
                    }
                );
            });

            const cardsContainer = colEl.querySelector(".column-cards");
            this.attachDropZoneEvents(colEl, cardsContainer, column.id);

            if (filteredTasks.length === 0) {
                const emptyBox = document.createElement("div");
                emptyBox.className = "empty-column-state";
                emptyBox.innerHTML = `
                    <i class="fa-regular fa-folder-open"></i>
                    <span>Hozircha vazifa yo‘q</span>
                `;
                cardsContainer.appendChild(emptyBox);
            } else {
                filteredTasks.forEach((task) => {
                    const cardEl = this.createTaskCardElement(task, column.id, colIndex, board.columns.length);
                    cardsContainer.appendChild(cardEl);
                });
            }

            this.kanbanBoard.appendChild(colEl);
        });

        const addColGhost = document.createElement("button");
        addColGhost.className = "add-column-ghost";
        addColGhost.type = "button";
        addColGhost.innerHTML = `
            <i class="fa-solid fa-plus"></i>
            <span>Yangi ustun qo‘shish</span>
        `;
        addColGhost.addEventListener("click", () => this.openColumnModal(null));
        this.kanbanBoard.appendChild(addColGhost);
    }

    createTaskCardElement(task, colId, colIndex, totalCols) {
        const card = document.createElement("article");
        card.className = "task-card";
        card.setAttribute("draggable", "true");
        card.setAttribute("data-task-id", task.id);

        const priorityMeta = this.getPriorityMeta(task.priority);
        const dueLabel = task.dueDate && task.dueDate.trim() !== "" ? task.dueDate : "Muddatsiz";
        const canMoveLeft = colIndex > 0;
        const canMoveRight = colIndex < totalCols - 1;

        card.innerHTML = `
            <div class="card-top-row">
                <div class="card-badges">
                    <span class="priority-badge ${priorityMeta.cls}">
                        <i class="fa-solid ${priorityMeta.icon}"></i>
                        <span>${priorityMeta.label}</span>
                    </span>
                    <span class="tag-badge">${this.escapeHtml(task.tag)}</span>
                </div>
                <div class="card-actions">
                    <button class="tiny-icon-btn card-edit-btn" type="button" title="Tahrirlash">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button class="tiny-icon-btn danger card-del-btn" type="button" title="O‘chirish">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
            <h3 class="card-title">${this.escapeHtml(task.title)}</h3>
            ${task.description ? `<p class="card-desc">${this.escapeHtml(task.description)}</p>` : ""}
            <div class="card-footer">
                <span class="card-due">
                    <i class="fa-regular fa-calendar"></i>
                    <span>${this.escapeHtml(dueLabel)}</span>
                </span>
                <div class="card-move-controls">
                    ${canMoveLeft ? `<button class="tiny-icon-btn move-left-btn" type="button" title="Chap ustunga"><i class="fa-solid fa-arrow-left"></i></button>` : ""}
                    ${canMoveRight ? `<button class="tiny-icon-btn move-right-btn" type="button" title="O‘ng ustunga"><i class="fa-solid fa-arrow-right"></i></button>` : ""}
                </div>
            </div>
        `;

        card.addEventListener("dragstart", (event) => {
            this.draggedTaskId = task.id;
            this.draggedFromColId = colId;
            this.dropHandled = false;
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData("text/plain", task.id);
            setTimeout(() => {
                card.classList.add("dragging");
            }, 0);
        });

        card.addEventListener("dragend", () => {
            card.classList.remove("dragging");
            this.draggedTaskId = null;
            this.draggedFromColId = null;
            document.querySelectorAll(".kanban-column.drag-over").forEach((col) => {
                col.classList.remove("drag-over");
            });
            if (!this.dropHandled) {
                this.renderBoard();
            }
            this.dropHandled = false;
        });

        card.querySelector(".card-edit-btn").addEventListener("click", () => {
            this.openTaskModal(task, colId);
        });

        card.querySelector(".card-del-btn").addEventListener("click", () => {
            this.openConfirmModal(
                "Vazifani o‘chirish",
                `"${task.title}" kartochkasini o‘chirishni xohlaysizmi?`,
                () => {
                    this.store.deleteTask(colId, task.id);
                    this.renderAll();
                    this.pulseSaved();
                    this.showToast("Vazifa o‘chirildi", "warning");
                }
            );
        });

        const leftBtn = card.querySelector(".move-left-btn");
        if (leftBtn) {
            leftBtn.addEventListener("click", () => {
                if (this.store.shiftTaskColumn(task.id, colId, -1)) {
                    this.renderAll();
                    this.pulseSaved();
                }
            });
        }

        const rightBtn = card.querySelector(".move-right-btn");
        if (rightBtn) {
            rightBtn.addEventListener("click", () => {
                if (this.store.shiftTaskColumn(task.id, colId, 1)) {
                    this.renderAll();
                    this.pulseSaved();
                }
            });
        }

        return card;
    }

    attachDropZoneEvents(colEl, cardsContainer, targetColId) {
        cardsContainer.addEventListener("dragover", (event) => {
            event.preventDefault();
            event.dataTransfer.dropEffect = "move";
            colEl.classList.add("drag-over");

            const draggingCard = document.querySelector(".task-card.dragging");
            if (!draggingCard) {
                return;
            }

            const emptyState = cardsContainer.querySelector(".empty-column-state");
            if (emptyState) {
                emptyState.classList.add("hidden");
            }

            const afterElement = this.getDragAfterElement(cardsContainer, event.clientY);
            if (!afterElement) {
                cardsContainer.appendChild(draggingCard);
            } else {
                cardsContainer.insertBefore(draggingCard, afterElement);
            }
        });

        cardsContainer.addEventListener("dragleave", (event) => {
            if (!colEl.contains(event.relatedTarget)) {
                colEl.classList.remove("drag-over");
            }
        });

        cardsContainer.addEventListener("drop", (event) => {
            event.preventDefault();
            colEl.classList.remove("drag-over");

            if (!this.draggedTaskId || !this.draggedFromColId) {
                return;
            }

            const draggingCard = document.querySelector(".task-card.dragging");
            let beforeTaskId = null;

            if (draggingCard) {
                let sibling = draggingCard.nextElementSibling;
                while (sibling && !sibling.classList.contains("task-card")) {
                    sibling = sibling.nextElementSibling;
                }
                if (sibling) {
                    beforeTaskId = sibling.getAttribute("data-task-id");
                }
            }

            this.dropHandled = true;
            this.store.moveTask(this.draggedTaskId, this.draggedFromColId, targetColId, beforeTaskId);
            this.renderAll();
            this.pulseSaved();
        });
    }

    getDragAfterElement(container, clientY) {
        const cards = [...container.querySelectorAll(".task-card:not(.dragging)")];
        let closest = { offset: Number.NEGATIVE_INFINITY, element: null };

        for (const card of cards) {
            const rect = card.getBoundingClientRect();
            const offset = clientY - rect.top - rect.height / 2;
            if (offset < 0 && offset > closest.offset) {
                closest = { offset, element: card };
            }
        }

        return closest.element;
    }

    openTaskModal(task, defaultColId) {
        const board = this.store.getActiveBoard();
        if (board.columns.length === 0) {
            this.showToast("Avval kamida bitta ustun yarating!", "warning");
            return;
        }

        this.taskFormError.classList.add("hidden");
        this.taskColumnSelect.innerHTML = "";
        board.columns.forEach((col) => {
            const option = document.createElement("option");
            option.value = col.id;
            option.textContent = col.title;
            this.taskColumnSelect.appendChild(option);
        });

        if (task) {
            this.taskModalTitle.textContent = "Vazifani tahrirlash";
            this.taskEditId.value = task.id;
            this.taskTitleInput.value = task.title;
            this.taskDescInput.value = task.description || "";
            this.taskColumnSelect.value = defaultColId;
            this.taskPrioritySelect.value = task.priority;
            this.taskTagSelect.value = task.tag;
            this.taskDueInput.value = task.dueDate || "";
        } else {
            this.taskModalTitle.textContent = "Yangi vazifa qo‘shish";
            this.taskEditId.value = "";
            this.taskForm.reset();
            this.taskColumnSelect.value = defaultColId || board.columns[0].id;
            this.taskPrioritySelect.value = "medium";
        }

        this.taskModal.classList.remove("hidden");
        this.taskTitleInput.focus();
    }

    handleTaskSubmit(event) {
        event.preventDefault();
        this.taskFormError.classList.add("hidden");

        try {
            const title = this.taskTitleInput.value.trim();
            const description = this.taskDescInput.value.trim();
            const colId = this.taskColumnSelect.value;
            const priority = this.taskPrioritySelect.value;
            const tag = this.taskTagSelect.value;
            const dueDate = this.taskDueInput.value.trim();
            const editId = this.taskEditId.value;

            if (title.length < 2) {
                throw new Error("Vazifa sarlavhasi kamida 2 ta belgidan iborat bo‘lishi kerak.");
            }

            const payload = { title, description, priority, tag, dueDate };

            if (editId) {
                this.store.updateTask(editId, colId, payload);
                this.showToast("Vazifa yangilandi", "success");
            } else {
                this.store.addTask(colId, payload);
                this.showToast("Yangi vazifa qo‘shildi", "success");
            }

            this.closeModal(this.taskModal);
            this.renderAll();
            this.pulseSaved();
        } catch (error) {
            this.taskFormErrorText.textContent = error.message;
            this.taskFormError.classList.remove("hidden");
        }
    }

    openColumnModal(column) {
        this.columnFormError.classList.add("hidden");

        if (column) {
            this.columnModalTitle.textContent = "Ustunni tahrirlash";
            this.columnEditId.value = column.id;
            this.columnTitleInput.value = column.title;
            this.selectedColColor = column.color;
        } else {
            this.columnModalTitle.textContent = "Yangi ustun yaratish";
            this.columnEditId.value = "";
            this.columnTitleInput.value = "";
            this.selectedColColor = "#6366F1";
        }

        this.columnSwatches.forEach((swatch) => {
            const isMatch = swatch.getAttribute("data-color") === this.selectedColColor;
            swatch.classList.toggle("active", isMatch);
        });

        this.columnModal.classList.remove("hidden");
        this.columnTitleInput.focus();
    }

    handleColumnSubmit(event) {
        event.preventDefault();
        this.columnFormError.classList.add("hidden");

        try {
            const title = this.columnTitleInput.value.trim();
            const editId = this.columnEditId.value;

            if (title.length < 2) {
                throw new Error("Ustun nomi kamida 2 ta belgidan iborat bo‘lishi kerak.");
            }

            if (editId) {
                this.store.updateColumn(editId, title, this.selectedColColor);
                this.showToast("Ustun yangilandi", "success");
            } else {
                this.store.addColumn(title, this.selectedColColor);
                this.showToast("Yangi ustun yaratildi", "success");
            }

            this.closeModal(this.columnModal);
            this.renderAll();
            this.pulseSaved();
        } catch (error) {
            this.columnFormErrorText.textContent = error.message;
            this.columnFormError.classList.remove("hidden");
        }
    }

    openBoardModal(board) {
        this.boardFormError.classList.add("hidden");

        if (board) {
            this.boardModalTitle.textContent = "Doskani tahrirlash";
            this.boardEditId.value = board.id;
            this.boardTitleInput.value = board.title;
            this.selectedBoardIcon = board.icon;
        } else {
            this.boardModalTitle.textContent = "Yangi loyiha doskasi";
            this.boardEditId.value = "";
            this.boardTitleInput.value = "";
            this.selectedBoardIcon = "fa-rocket";
        }

        this.boardIconChoices.forEach((choice) => {
            const isMatch = choice.getAttribute("data-icon") === this.selectedBoardIcon;
            choice.classList.toggle("active", isMatch);
        });

        this.boardModal.classList.remove("hidden");
        this.boardTitleInput.focus();
    }

    handleBoardSubmit(event) {
        event.preventDefault();
        this.boardFormError.classList.add("hidden");

        try {
            const title = this.boardTitleInput.value.trim();
            const editId = this.boardEditId.value;

            if (title.length < 2) {
                throw new Error("Doska nomi kamida 2 ta belgidan iborat bo‘lishi kerak.");
            }

            if (editId) {
                this.store.updateBoard(editId, title, this.selectedBoardIcon);
                this.showToast("Doska nomi yangilandi", "success");
            } else {
                this.store.addBoard(title, this.selectedBoardIcon);
                this.showToast("Yangi doska yaratildi", "success");
            }

            this.closeModal(this.boardModal);
            this.renderAll();
            this.pulseSaved();
        } catch (error) {
            this.boardFormErrorText.textContent = error.message;
            this.boardFormError.classList.remove("hidden");
        }
    }

    openConfirmModal(title, message, onConfirm) {
        this.confirmTitle.textContent = title;
        this.confirmMessage.textContent = message;
        this.pendingConfirmAction = onConfirm;
        this.confirmModal.classList.remove("hidden");
    }

    closeModal(modalEl) {
        modalEl.classList.add("hidden");
        if (modalEl === this.confirmModal) {
            this.pendingConfirmAction = null;
        }
    }

    exportWorkspaceJson() {
        try {
            const jsonText = JSON.stringify(this.store.getState(), null, 2);
            const dataUrl = `data:application/json;charset=utf-8,${encodeURIComponent(jsonText)}`;
            const link = document.createElement("a");
            link.setAttribute("href", dataUrl);
            link.setAttribute("download", "nexusboard-backup.json");
            document.body.appendChild(link);
            link.click();
            link.remove();
            this.showToast("JSON zaxira fayli yuklab olindi", "info");
        } catch (error) {
            this.showToast("Eksport qilishda xatolik yuz berdi", "error");
        }
    }

    async pulseSaved() {
        this.saveStatusBadge.classList.add("pulse");
        await this.wait(320);
        this.saveStatusBadge.classList.remove("pulse");
    }

    async showToast(message, type = "info") {
        let iconClass = "fa-circle-info";
        switch (type) {
            case "success":
                iconClass = "fa-circle-check";
                break;
            case "warning":
                iconClass = "fa-triangle-exclamation";
                break;
            case "error":
                iconClass = "fa-circle-exclamation";
                break;
            default:
                iconClass = "fa-circle-info";
        }

        const toast = document.createElement("div");
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <i class="fa-solid ${iconClass}"></i>
            <span>${this.escapeHtml(message)}</span>
        `;
        this.toastContainer.appendChild(toast);

        await this.wait(2800);
        toast.classList.add("hide");
        await this.wait(320);
        toast.remove();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new KanbanApp();
});