// Shared English/Persian Wiki content. Commands are identical in both locales.
const t = (en, fa) => ({ en, fa });
const section = (id, en, fa, fields) => ({ id, title: t(en, fa), ...fields });
const p = (en, fa) => ({ text: t(en, fa) });
const list = (en, fa) => ({ items: t(en, fa) });
const code = (en, fa, command) => ({ caption: t(en, fa), command });
const note = (en, fa) => ({ warning: t(en, fa) });
const link = (en, fa, href) => ({ label: t(en, fa), href });
const repo = "https://github.com/PersOS-Projects/Pers-OS";
const source = path => repo + "/blob/main/" + path;

export const guides = [
  {
    slug: "installation", icon: "desktop", accent: "mint",
    title: t("Install Pers OS", "نصب پرس او‌اس"),
    description: t("From downloading the ISO to your first login.", "از دریافت فایل ISO تا اولین ورود به سیستم."),
    sections: [
      section("prepare", "Before you begin", "پیش از شروع", { blocks: [
        note("Pers OS is experimental. Back up your files. For your first installation, use a virtual machine with an empty virtual disk of at least 20 GB; this is the project's suggested starting point, not a guarantee of hardware compatibility. Secure Boot signing is not provided yet.", "پرس او‌اس هنوز آزمایشی است. از فایل‌هایتان پشتیبان بگیرید. برای نخستین نصب، از ماشین مجازی با دیسک مجازی خالی حداقل ۲۰ گیگابایتی استفاده کنید؛ این پیشنهاد پروژه است و تضمین سازگاری سخت‌افزاری نیست. امضای Secure Boot هنوز ارائه نشده است."),
        p("Download the ISO with the Download button on the Pers OS home page. GitHub Actions artifacts may require signing in and expire after seven days. The longer-term release mirror may provide ISO parts rather than a single file.", "فایل ISO را با دکمهٔ دانلود در صفحهٔ اصلی پرس او‌اس دریافت کنید. دریافت فایل از GitHub Actions ممکن است نیازمند ورود به حساب باشد و فایل‌ها پس از هفت روز منقضی می‌شوند. آینهٔ انتشار بلندمدت ممکن است فایل ISO را به چند بخش تقسیم کند."),
        p("If the matching SHA256SUMS file is available, put it beside the downloaded image and compare the hash before booting. Use the checksum from the same build, not a different release.", "اگر فایل SHA256SUMS همان بیلد موجود است، آن را کنار تصویر دانلودشده قرار دهید و پیش از بوت، هش را بررسی کنید. از هش نسخهٔ دیگری استفاده نکنید."),
        code("Check the downloaded image on Linux", "بررسی تصویر دانلودشده در لینوکس", "sha256sum --check SHA256SUMS")
      ] }),
      section("boot", "Boot the live image", "بوت محیط زنده", { blocks: [
        list(["In your VM software, create a 64-bit Linux virtual machine, attach the ISO as its optical disk, and boot it.", "For a physical computer, use a trusted bootable USB writer to write the ISO to a spare USB drive. Confirm the selected device carefully: writing the image erases that USB. Choose it from the computer's boot menu.", "Wait for the live Plasma session. Choose Try without installing to explore, or Install Pers Linux in Pers Welcome to open Calamares."], ["در نرم‌افزار ماشین مجازی، یک ماشین لینوکس ۶۴ بیتی بسازید، ISO را به درایو نوری آن متصل کنید و آن را بوت کنید.", "برای رایانهٔ واقعی، با ابزار مطمئن ساخت USB بوتیبل، تصویر را روی فلش خالی بنویسید. درایو انتخاب‌شده را دقیق بررسی کنید؛ نوشتن تصویر اطلاعات فلش را پاک می‌کند. آن را از منوی بوت رایانه انتخاب کنید.", "منتظر محیط زندهٔ Plasma بمانید. برای آزمایش بدون نصب، Try without installing و برای باز کردن Calamares گزینهٔ Install Pers Linux را در Pers Welcome انتخاب کنید."]),
        p("If the live session requests credentials, its username and password are both perslinux. These credentials are for live media only.", "اگر محیط زنده نام کاربری و رمز عبور خواست، هر دو perslinux هستند. این اطلاعات فقط مربوط به محیط زنده‌اند.")
      ] }),
      section("desktops", "Choose a desktop and login manager", "انتخاب محیط دسکتاپ و مدیر ورود", { blocks: [
        p("In Calamares, select your language, location and keyboard, then open Desktop and Login. The installer recommends a login manager when you choose a desktop.", "در Calamares زبان، منطقه و صفحه‌کلید را انتخاب کنید و سپس وارد Desktop and Login شوید. نصب‌کننده بر اساس دسکتاپ انتخابی یک مدیر ورود پیشنهاد می‌کند."),
        { table: { headers: t(["Desktop", "Recommended login manager"], ["محیط دسکتاپ", "مدیر ورود پیشنهادی"]), rows: [
          ["KDE Plasma", "Plasma Login Manager"], ["COSMIC", "COSMIC Greeter"], ["GNOME", "GDM"], ["XFCE", "SDDM"]
        ] } },
        note("Hyprland is a beta desktop option in development but is absent from the current Calamares desktop selector. Do not select or force it as part of this installation.", "Hyprland در حال توسعه و آزمایشی است، اما در انتخابگر دسکتاپ Calamares فعلی وجود ندارد. در این نصب آن را به‌صورت اجباری فعال نکنید.")
      ] }),
      section("install", "Partition and install", "پارتیشن‌بندی و نصب", { blocks: [
        list(["Verify the target disk by name and size. For an empty VM disk only, the erase-disk option is the simplest way to create partitions.", "For an existing system, stop if you are unsure about manual partitions or dual boot. Never erase a disk containing files you want to keep.", "Create your own username and password on the Users screen. Review the Summary carefully, especially the target disk and partition operations.", "Confirm installation only when everything is correct. Wait until Calamares reports success on its final screen. Restart and disconnect the installation media when prompted."], ["دیسک مقصد را با نام و ظرفیت بررسی کنید. فقط برای دیسک مجازی خالی، گزینهٔ پاک‌کردن دیسک ساده‌ترین روش ساخت پارتیشن‌هاست.", "برای سیستم دارای داده، اگر دربارهٔ پارتیشن‌بندی دستی یا بوت دوگانه مطمئن نیستید ادامه ندهید. دیسک حاوی فایل‌های موردنیاز را پاک نکنید.", "در صفحهٔ Users نام کاربری و رمز عبور خودتان را بسازید. خلاصهٔ نصب را با دقت بررسی کنید؛ به‌ویژه دیسک مقصد و عملیات پارتیشن‌بندی.", "فقط پس از اطمینان از همهٔ موارد نصب را تأیید کنید. منتظر پیام موفقیت در صفحهٔ پایانی Calamares بمانید. سیستم را راه‌اندازی مجدد کنید و در زمان درخواست، رسانهٔ نصب را جدا کنید."])
      ] }),
      section("first-login", "After restarting", "پس از راه‌اندازی مجدد", { blocks: [
        p("Sign in with the account you created. Connect to the network. Update through Store's Updates tab or open Terminal and perform a full update. Reboot after kernel or important system updates.", "با حسابی که ساخته‌اید وارد شوید. به شبکه متصل شوید. از بخش Updates برنامهٔ Store یا از طریق Terminal سیستم را کامل به‌روز کنید. پس از به‌روزرسانی هسته یا اجزای مهم سیستم، راه‌اندازی مجدد انجام دهید."),
        code("Update the installed system", "به‌روزرسانی سیستم نصب‌شده", "sudo pacman -Syu"),
        p("If installation fails, keep the exact error and use the read-only details dialog in Pers Welcome. Its launcher log is usually at ~/.local/state/pers-installer/launcher.log. A successful live boot is not proof that every hardware or disk installation works.", "اگر نصب شکست خورد، متن دقیق خطا و پنجرهٔ جزئیات Pers Welcome را نگه دارید. گزارش اجرا معمولاً در ~/.local/state/pers-installer/launcher.log قرار دارد. بوت موفق محیط زنده به معنای موفقیت نصب روی همهٔ سخت‌افزارها نیست.")
      ] })
    ],
    links: [link("Installer documentation", "مستندات نصب‌کننده", source("docs/installer-interface.md")), link("Release and build notes", "یادداشت‌های انتشار و بیلد", repo)]
  },
  {
    slug: "packages", icon: "package", accent: "blue",
    title: t("Packages & Pacman", "بسته‌ها و Pacman"),
    description: t("Install, search, update and remove real Arch packages with Store or the terminal.", "نصب، جست‌وجو، به‌روزرسانی و حذف بسته‌های آرچ با Store یا پایانه."),
    sections: [
      section("store", "Using the Store", "استفاده از Store", { blocks: [
        p("Open Store from the applications menu. It uses the official repositories and mirrors configured in Pacman. It does not automatically install from the AUR.", "برنامهٔ Store را از منوی برنامه‌ها باز کنید. این برنامه از مخازن و آینه‌های تنظیم‌شده در Pacman استفاده می‌کند و بسته‌های AUR را خودکار نصب نمی‌کند."),
        list(["Search for an application or browse Discover. Open its details to check the package, version and dependencies.", "Choose Get, review the transaction and authorize it when prompted. Read any Pacman questions before confirming.", "Use Installed to find a package you no longer need, or Updates to run a complete system upgrade."], ["برنامه را جست‌وجو کنید یا Discover را مرور کنید. جزئیات آن را برای بررسی بسته، نسخه و وابستگی‌ها باز کنید.", "Get را انتخاب کنید، عملیات را بررسی کنید و در صورت درخواست مجوز مدیر سیستم را بدهید. پیش از تأیید، پرسش‌های Pacman را بخوانید.", "برای یافتن بسته‌های غیرضروری از Installed و برای ارتقای کامل سیستم از Updates استفاده کنید."])
      ] }),
      section("pacman", "Common terminal commands", "دستورهای کاربردی پایانه", { blocks: [
        p("Open Terminal. These examples use nano, a small text editor; substitute an actual package name from Arch's package catalog. Search and information commands do not need sudo.", "Terminal را باز کنید. این مثال‌ها از ویرایشگر کوچک nano استفاده می‌کنند؛ می‌توانید نام بسته‌ای واقعی را از فهرست آرچ جایگزین کنید. دستورهای جست‌وجو و اطلاعات به sudo نیاز ندارند."),
        code("Search repositories", "جست‌وجو در مخازن", "pacman -Ss nano"),
        code("View a package's metadata", "مشاهدهٔ اطلاعات بسته", "pacman -Si nano"),
        code("Update and install", "به‌روزرسانی و نصب", "sudo pacman -Syu nano"),
        code("Check an installed package", "بررسی بستهٔ نصب‌شده", "pacman -Qi nano"),
        code("List installed packages", "فهرست بسته‌های نصب‌شده", "pacman -Q"),
        code("Remove the example package after reviewing the transaction", "حذف بستهٔ نمونه پس از بررسی عملیات", "sudo pacman -R nano"),
        note("On a rolling Arch-based system, do not refresh the package database and install individual packages without a full upgrade (for example, do not use pacman -Sy nano). Avoid forced removals or disabling signature checks.", "در سیستم آرچ با انتشار غلتان، پایگاه بسته‌ها را بدون به‌روزرسانی کامل تازه نکنید و بسته نصب نکنید (برای نمونه از pacman -Sy nano استفاده نکنید). از حذف اجباری یا غیرفعال‌کردن بررسی امضا خودداری کنید.")
      ] }),
      section("included", "What's included in Pers OS?", "چه بسته‌هایی در پرس او‌اس هستند؟", { blocks: [
        p("These are the shared package roots in the current source, not a complete list of dependencies or installed versions. The installer also retains packages required by the desktop and login manager you select.", "این موارد بسته‌های پایهٔ مشترک در سورس فعلی هستند، نه همهٔ وابستگی‌ها یا نسخه‌های نصب‌شده. نصب‌کننده بسته‌های لازم برای دسکتاپ و مدیر ورود انتخابی شما را نیز نگه می‌دارد."),
        { table: { headers: t(["Purpose", "Package names"], ["کاربرد", "نام بسته‌ها"]), rows: [
          [t("Everyday apps", "برنامه‌های روزمره"), "firefox, dolphin, kate, fastfetch, fish"],
          [t("Audio and networking", "صدا و شبکه"), "networkmanager, pipewire, wireplumber, pipewire-pulse"],
          [t("Development", "توسعه"), "gcc, make, git, python, ccache, fakeroot"],
          [t("Graphics and input", "گرافیک و ورودی"), "mesa, vulkan-intel, vulkan-radeon, xorg-xwayland, xorg-xauth, xorg-server, xf86-input-libinput"],
          [t("Desktop and permissions", "دسکتاپ و مجوزها"), "kglobalaccel, sudo, polkit-kde-agent, qt6-tools, qt6-wayland"],
          [t("Fonts and emoji", "قلم و ایموجی"), "ttf-dejavu, noto-fonts, noto-fonts-emoji, pers-color-emoji"],
          [t("Boot and maintenance", "بوت و نگهداری"), "grub, efibootmgr, os-prober, rsync, archlinux-keyring, pacman-contrib"],
          [t("Performance and terminal visuals", "کارایی و نمایش پایانه"), "gamemode, switcheroo-control, chafa"]
        ] } },
        { table: { headers: t(["Desktop / login", "Key packages"], ["دسکتاپ / مدیر ورود", "بسته‌های اصلی"]), rows: [
          ["KDE Plasma", "plasma-meta, konsole"], ["GNOME", "gnome-shell, gnome-control-center, nautilus"], ["COSMIC", "cosmic-session, cosmic-settings"], ["XFCE", "xfce4-session, xfdesktop, xfce4-panel, thunar"],
          [t("Hyprland (beta; not in current installer)", "Hyprland (آزمایشی؛ خارج از نصب‌کنندهٔ فعلی)"), "hyprland, uwsm, alacritty, hyprlauncher"],
          [t("Login managers", "مدیران ورود"), "plasma-login-manager, sddm, gdm, cosmic-greeter"]
        ] } }
      ] }),
      section("troubleshooting", "When a package operation fails", "رفع خطای عملیات بسته‌ها", { blocks: [
        p("If mirrors time out, check your connection and configured mirrors. If a transaction reports a signature error, proxy error or missing dependency, read the message and consult the official package/signing documentation before retrying. Do not mix outdated repositories or bypass verification. Check Arch Linux news before major updates.", "اگر دریافت از آینه‌ها زمان زیادی برد، اتصال شبکه و آینه‌های تنظیم‌شده را بررسی کنید. در صورت خطای امضا، پراکسی یا وابستگی، پیام را بخوانید و پیش از تلاش مجدد به مستندات رسمی بسته‌ها و امضا مراجعه کنید. مخازن قدیمی را ترکیب نکنید و اعتبارسنجی را دور نزنید. پیش از ارتقاهای مهم، اخبار آرچ را بررسی کنید.")
      ] })
    ],
    links: [link("Pers Store guide", "راهنمای Store", source("docs/store.md")), link("Full source package list", "فهرست بسته‌های سورس", source("packages.txt")), link("Desktop package definitions", "تعریف بسته‌های دسکتاپ", source("overlay/usr/share/pers/desktop-packages.sh")), link("Arch package search", "جست‌وجوی بسته‌های آرچ", "https://archlinux.org/packages/"), link("Pacman manual", "راهنمای Pacman", "https://man.archlinux.org/man/pacman.8"), link("Arch system maintenance", "نگهداری سیستم آرچ", "https://wiki.archlinux.org/title/System_maintenance")]
  },
  {
    slug: "themes", icon: "settings", accent: "violet",
    title: t("Themes & desktops", "پوسته‌ها و دسکتاپ‌ها"),
    description: t("Personalize colors, wallpapers, cursors, panels and your login screen.", "شخصی‌سازی رنگ‌ها، تصویر زمینه، نشانگر، پنل و صفحهٔ ورود."),
    sections: [
      section("plasma", "KDE Plasma", "KDE Plasma", { blocks: [
        list(["Open System Settings and search for Global Theme. Choose a theme, review which settings will change, and apply it.", "Search for Colors, Icons or Cursors in System Settings to change individual parts; choose PersCursor if you prefer the original cursor.", "Right-click the desktop and open Desktop and Wallpaper (the wording may vary by version) to choose a supplied wallpaper or your own image."], ["System Settings را باز کنید و Global Theme را جست‌وجو کنید. پوسته را انتخاب کنید، تغییرات را بررسی کنید و آن را اعمال کنید.", "برای تغییر جداگانهٔ اجزا، Colors، Icons یا Cursors را در System Settings جست‌وجو کنید؛ برای نشانگر اصلی، PersCursor را انتخاب کنید.", "روی دسکتاپ راست‌کلیک کنید و Desktop and Wallpaper را باز کنید (نام گزینه ممکن است در نسخه‌های مختلف فرق کند). تصویر زمینهٔ آماده یا تصویر دلخواهتان را انتخاب کنید."])
      ] }),
      section("gnome", "GNOME", "GNOME", { blocks: [
        p("Open Settings → Appearance. Change the light/dark style, accent color if available, and wallpaper. Choose an included background or add your own picture. GNOME retains its native overview and dock behavior.", "Settings و سپس Appearance را باز کنید. حالت روشن یا تاریک، رنگ تأکیدی در صورت وجود و تصویر زمینه را تغییر دهید. تصویر آماده یا دلخواه را انتخاب کنید. GNOME رفتار اصلی نمای کلی و داک خودش را حفظ می‌کند.")
      ] }),
      section("cosmic", "COSMIC", "COSMIC", { blocks: [
        p("Open COSMIC Settings and find Appearance to adjust dark/light mode, accent and theme colors. Use the background and panel/dock settings to personalize the rest. Pers defaults use a dark look and green accent.", "COSMIC Settings را باز کنید و Appearance را برای تنظیم روشنایی، تاریکی، رنگ تأکیدی و رنگ‌های پوسته پیدا کنید. از تنظیمات پس‌زمینه و پنل یا داک برای شخصی‌سازی بخش‌های دیگر استفاده کنید. پیش‌فرض پرس ظاهر تیره و رنگ تأکیدی سبز دارد.")
      ] }),
      section("xfce", "XFCE", "XFCE", { blocks: [
        p("Open Settings Manager. Use Appearance for GTK style, icons and fonts; Window Manager for window decorations; Mouse and Touchpad for cursor theme; Desktop for wallpaper; and Panel for panel position and items. Choose the options appropriate for your X11 or Wayland session.", "Settings Manager را باز کنید. از Appearance برای ظاهر GTK، آیکون‌ها و قلم‌ها؛ Window Manager برای قاب پنجره؛ Mouse and Touchpad برای نشانگر؛ Desktop برای تصویر زمینه و Panel برای جایگاه و اجزای پنل استفاده کنید. گزینه‌های متناسب با نشست X11 یا Wayland خود را انتخاب کنید.")
      ] }),
      section("hyprland", "Hyprland (beta)", "Hyprland (آزمایشی)", { blocks: [
        note("The current installer does not offer Hyprland. The following is for people already using a Hyprland development build; do not copy this configuration to Plasma, GNOME, XFCE or COSMIC.", "نصب‌کنندهٔ فعلی Hyprland را ارائه نمی‌کند. این بخش برای کسانی است که از قبل بیلد توسعهٔ Hyprland را دارند؛ این تنظیمات را روی Plasma، GNOME، XFCE یا COSMIC کپی نکنید."),
        p("Pers has a Lua configuration in the source at overlay/etc/skel/.config/hypr/hyprland.lua. For an existing installation, inspect your actual ~/.config/hypr files, back up your config before editing, and use documentation for your installed Hyprland version. Change one setting at a time; use your version's wallpaper tool for backgrounds.", "پرس فایل تنظیمات Lua را در سورس به مسیر overlay/etc/skel/.config/hypr/hyprland.lua دارد. برای نصب موجود، فایل‌های واقعی ~/.config/hypr را بررسی کنید، پیش از ویرایش نسخهٔ پشتیبان تهیه کنید و از مستندات نسخهٔ نصب‌شدهٔ Hyprland استفاده کنید. هر بار یک تنظیم را تغییر دهید و برای پس‌زمینه از ابزار نسخهٔ خودتان استفاده کنید.")
      ] }),
      section("login", "Login screen & shared defaults", "صفحهٔ ورود و پیش‌فرض‌های مشترک", { blocks: [
        p("In Calamares, choose Plasma Login Manager, SDDM, GDM or COSMIC Greeter. These are login managers, separate from the desktop theme. Where supported, look for the matching Login Screen setting in the desktop's settings. GDM and COSMIC Greeter do not necessarily expose a supported theme picker; prefer their supported defaults.", "در Calamares یکی از Plasma Login Manager، SDDM، GDM یا COSMIC Greeter را انتخاب کنید. این‌ها مدیر ورود هستند و با پوستهٔ دسکتاپ تفاوت دارند. در صورت پشتیبانی، تنظیم Login Screen مربوط به مدیر ورود را در تنظیمات دسکتاپ پیدا کنید. GDM و COSMIC Greeter الزاماً انتخابگر رسمی پوسته ندارند؛ از پیش‌فرض‌های پشتیبانی‌شده استفاده کنید."),
        p("PersCursor is installed under /usr/share/icons/PersCursor. The appearance helper initializes supported desktops on first login and preserves later customization. Updating the source repository alone will not change settings in already installed systems.", "PersCursor در مسیر /usr/share/icons/PersCursor نصب شده است. ابزار ظاهر پرس دسکتاپ‌های پشتیبانی‌شده را در اولین ورود آماده می‌کند و تغییرات بعدی کاربر را حفظ می‌کند. به‌روزرسانی سورس به تنهایی تنظیمات سیستم‌های نصب‌شده را تغییر نمی‌دهد.")
      ] })
    ],
    links: [link("Pers appearance defaults", "پیش‌فرض‌های ظاهر پرس", source("docs/appearance.md")), link("Plasma documentation", "مستندات Plasma", "https://docs.kde.org/"), link("GNOME appearance", "ظاهر GNOME", "https://help.gnome.org/gnome-help/look-background.html"), link("XFCE documentation", "مستندات XFCE", "https://docs.xfce.org/"), link("COSMIC customization", "شخصی‌سازی COSMIC", "https://system76.com/cosmic/"), link("Hyprland documentation", "مستندات Hyprland", "https://wiki.hypr.land/")]
  },
  {
    slug: "tools", icon: "speed", accent: "amber",
    title: t("Pers tools & settings", "ابزارها و تنظیمات پرس"),
    description: t("Learn about Performance, FastKeys, fonts, Emojy's and other included tools.", "آشنایی با Performance، میانبرها، قلم‌ها، Emojy's و ابزارهای همراه."),
    sections: [
      section("performance", "Performance profiles", "حالت‌های کارایی", { blocks: [
        p("Open Performance in the applications menu. Choose Balanced for normal settings, Gaming for a GameMode request, or Development for the available development options. Apply the profile. Revert to Balanced when you no longer need a special profile. Benefits depend on hardware, drivers and workload; no specific FPS gain is promised.", "Performance را از منوی برنامه‌ها باز کنید. Balanced برای تنظیمات عادی، Gaming برای درخواست GameMode و Development برای گزینه‌های توسعه است. حالت را اعمال کنید و پس از پایان کار به Balanced برگردید. نتیجه به سخت‌افزار، درایورها و نوع کار بستگی دارد و افزایش FPS مشخصی تضمین نمی‌شود."),
        code("Open Performance", "باز کردن Performance", "pers-performance")
      ] }),
      section("keys", "FastKeys & Terminal", "میانبرها و پایانه", { blocks: [
        p("FastKey means Super (usually the Windows key). In the configured Plasma session, FastKey+K opens the cheatsheet, FastKey+W closes the active window, FastKey+Enter opens Konsole and FastKey+B opens Firefox. Other desktops can use different shortcuts; open Pers FastKeys for the active session.", "FastKey یعنی کلید Super (معمولاً کلید ویندوز). در نشست پیش‌فرض Plasma، ترکیب FastKey+K راهنمای میانبرها، FastKey+W بستن پنجره، FastKey+Enter باز کردن Konsole و FastKey+B باز کردن Firefox را انجام می‌دهد. دسکتاپ‌های دیگر ممکن است میانبرهای متفاوت داشته باشند؛ Pers FastKeys را برای نشست فعال باز کنید."),
        code("Open the shortcuts guide", "باز کردن راهنمای میانبرها", "pers-keys --show"),
        code("Launch the system's terminal", "اجرای پایانهٔ سیستم", "pers-terminal"),
        code("Display system information", "نمایش اطلاعات سیستم", "fastfetch"),
        p("Fish is the default shell for users created by the installer. To run a Bash script, use bash script.sh instead of assuming Fish understands Bash syntax.", "Fish پوستهٔ پیش‌فرض کاربران ساخته‌شده با نصب‌کننده است. برای اجرای اسکریپت Bash از bash script.sh استفاده کنید؛ نحو Bash الزاماً در Fish معتبر نیست.")
      ] }),
      section("fonts", "Persian fonts & emoji", "قلم‌های فارسی و ایموجی", { blocks: [
        p("Open Persian & Emoji Fonts. Select installed fonts independently for Persian text and emoji, then Apply and reopen apps. Vazirmatn is the default Persian font. Default restores Pers preferences. Some apps and websites use their own fonts.", "Persian & Emoji Fonts را باز کنید. قلم‌های نصب‌شدهٔ فارسی و ایموجی را جداگانه انتخاب کنید، Apply را بزنید و برنامه‌ها را دوباره باز کنید. Vazirmatn قلم فارسی پیش‌فرض است. Default تنظیمات پرس را برمی‌گرداند. برخی برنامه‌ها و سایت‌ها قلم مخصوص خودشان را دارند."),
        code("Open font preferences", "باز کردن تنظیمات قلم", "pers-fonts"),
        p("Emojy's is a separate emoji picker for Plasma, GNOME, COSMIC and XFCE. Search for an emoji, select it, copy and paste into another application. If its verified emoji font is not bundled in your build, follow the in-app prompt. The picker is not enabled on Hyprland.", "Emojy's انتخابگر جداگانهٔ ایموجی برای Plasma، GNOME، COSMIC و XFCE است. ایموجی را جست‌وجو و انتخاب کنید، سپس کپی و در برنامهٔ دیگری جای‌گذاری کنید. اگر قلم تأییدشدهٔ ایموجی در بیلد شما موجود نیست، راهنمای داخل برنامه را دنبال کنید. این انتخابگر روی Hyprland فعال نیست."),
        code("Launch Emojy's on supported desktops", "اجرای Emojy's در دسکتاپ‌های پشتیبانی‌شده", "pers-emojys")
      ] }),
      section("calculator", "Calculator", "ماشین‌حساب", { blocks: [
        p("Open Pers Calculator from the applications menu for arithmetic and scientific functions. Store is covered in the Packages & Pacman guide.", "Pers Calculator را از منوی برنامه‌ها برای محاسبات عادی و توابع علمی باز کنید. راهنمای Store در بخش بسته‌ها و Pacman قرار دارد."),
        code("Launch Calculator", "اجرای ماشین‌حساب", "pers-calculator")
      ] })
    ],
    links: [link("Font documentation", "مستندات قلم‌ها", source("docs/fonts.md")), link("Emojy's documentation", "مستندات Emojy's", source("docs/emojys.md")), link("Pers OS project", "پروژهٔ پرس او‌اس", repo)]
  },
  {
    slug: "git", icon: "repository", accent: "blue",
    title: t("Git & GitHub", "آموزش Git و GitHub"),
    description: t("Clone source code, pull updates, commit your changes and push them to GitHub.", "کلون سورس، دریافت تغییرات، ساخت کامیت و ارسال به گیت‌هاب."),
    sections: [
      section("setup", "Set up Git", "راه‌اندازی Git", { blocks: [
        p("Git tracks source-code history. GitHub hosts Git repositories. Git is included in Pers OS; if missing, install it with Pacman. Configure the display name and email for your commits, replacing the example values with your own (a GitHub no-reply address is fine).", "Git تاریخچهٔ سورس را ثبت می‌کند و GitHub میزبان مخازن Git است. Git در پرس او‌اس موجود است؛ اگر نصب نیست، از Pacman استفاده کنید. نام و ایمیل کامیت را تنظیم کنید و مقادیر نمونه را با اطلاعات خودتان جایگزین کنید (ایمیل no-reply گیت‌هاب نیز مناسب است)."),
        code("Install Git if needed", "نصب Git در صورت نیاز", "sudo pacman -Syu git"),
        code("Set author information", "تنظیم اطلاعات نویسنده", 'git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"'),
        p("For pushing over HTTPS, authenticate through GitHub CLI or a secure credential helper. Your normal GitHub account password is not accepted for Git operations; use an authorized method. Never place passwords, private keys or tokens in a source file, remote URL or commit.", "برای ارسال با HTTPS از GitHub CLI یا ابزار امن مدیریت اعتبارنامه استفاده کنید. رمز عادی حساب GitHub برای عملیات Git پذیرفته نمی‌شود؛ از روش مجاز احراز هویت استفاده کنید. رمز، کلید خصوصی یا توکن را در فایل سورس، آدرس مخزن یا کامیت قرار ندهید.")
      ] }),
      section("clone", "Clone Pers OS", "کلون پرس او‌اس", { blocks: [
        p("The following downloads the Pers OS source into a new folder. It does not install or upgrade your operating system.", "دستورهای زیر سورس پرس او‌اس را در پوشه‌ای جدید دانلود می‌کنند. سیستم‌عامل شما را نصب یا به‌روز نمی‌کنند."),
        code("Clone the project", "کلون پروژه", "git clone https://github.com/PersOS-Projects/Pers-OS.git\ncd Pers-OS\ngit status")
      ] }),
      section("pull", "Pull updates", "دریافت تغییرات با Pull", { blocks: [
        p("In an existing checkout, check that you have no uncommitted changes you need to save, then switch to main and retrieve newer commits. Fast-forward-only pull stops rather than silently merging diverged history.", "در پوشهٔ کلون‌شده بررسی کنید تغییرات ثبت‌نشدهٔ ضروری نداشته باشید، سپس به main بروید و کامیت‌های جدید را دریافت کنید. گزینهٔ fast-forward-only در صورت اختلاف تاریخچه متوقف می‌شود و ادغام ناخواسته انجام نمی‌دهد."),
        code("Update the main branch", "به‌روزرسانی شاخهٔ main", "git status\ngit switch main\ngit pull --ff-only origin main")
      ] }),
      section("push", "Commit and push", "کامیت و Push", { blocks: [
        p("If you have write access and are allowed to push directly to main, pull before editing, make your change and review the diff. The example changes README.md; stage the file you actually edited instead of blindly staging every file.", "اگر دسترسی نوشتن دارید و مجاز به ارسال مستقیم به main هستید، پیش از ویرایش pull کنید، تغییر را انجام دهید و diff را بررسی کنید. در مثال زیر README.md تغییر کرده است؛ به جای افزودن همهٔ فایل‌ها، فقط فایل واقعاً ویرایش‌شده را stage کنید."),
        code("Review, commit and push", "بررسی، کامیت و ارسال", 'git status\ngit diff\ngit add README.md\ngit diff --cached\ngit commit -m "Update documentation"\ngit push origin main'),
        p("Without direct write access, fork the public project on GitHub, clone your fork, commit on a branch and push to your fork, then open a pull request against the upstream main branch. Follow repository rules; protected branches may require reviews.", "اگر دسترسی نوشتن مستقیم ندارید، پروژهٔ عمومی را در GitHub فورک کنید، فورک خودتان را کلون کنید، روی شاخه‌ای کامیت بسازید و به فورک ارسال کنید؛ سپس Pull Request به شاخهٔ main پروژهٔ اصلی باز کنید. قوانین مخزن را رعایت کنید؛ شاخه‌های محافظت‌شده ممکن است نیاز به بازبینی داشته باشند.")
      ] }),
      section("conflicts", "If a push is rejected", "اگر Push رد شد", { blocks: [
        p("Check the exact error. For a non-fast-forward rejection, fetch and inspect both histories. If there are conflicting changes, resolve them intentionally and run tests before pushing again. Do not force-push over other contributors' work.", "پیام دقیق خطا را بررسی کنید. اگر push به دلیل non-fast-forward رد شد، fetch کنید و تاریخچهٔ هر دو طرف را بررسی کنید. در صورت تعارض، آن را با دقت حل کنید و پیش از ارسال مجدد تست‌ها را اجرا کنید. روی تغییرات دیگران force-push نکنید."),
        code("Inspect history without overwriting files", "بررسی تاریخچه بدون بازنویسی فایل‌ها", "git fetch origin\ngit log --oneline --graph --all -20")
      ] })
    ],
    links: [link("Git pull reference", "مرجع Git pull", "https://git-scm.com/docs/git-pull"), link("GitHub push guide", "راهنمای Push در GitHub", "https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository"), link("GitHub authentication and remotes", "احراز هویت و مخازن راه دور", "https://docs.github.com/en/get-started/git-basics/about-remote-repositories")]
  },
  {
    slug: "build", icon: "build", accent: "violet",
    title: t("Build from source", "ساخت از سورس"),
    description: t("Create your own ISO, understand the source tree and verify a local build.", "ساخت ISO شخصی، آشنایی با ساختار سورس و بررسی بیلد محلی."),
    sections: [
      section("requirements", "Prepare an Arch Linux build host", "آماده‌سازی سیستم بیلد آرچ", { blocks: [
        p("Use an up-to-date Arch Linux VM or dedicated build machine with sufficient RAM, disk space and network access. The current build script warns below 16 GiB free; allow additional space for package caches and output artifacts. Do not build packages as root. The full script requests elevated privileges for the operations that need them.", "از ماشین مجازی آرچ به‌روز یا سیستم مجزای بیلد با رم، فضای دیسک و شبکهٔ کافی استفاده کنید. اسکریپت فعلی برای فضای آزاد کمتر از ۱۶ گیبی‌بایت هشدار می‌دهد؛ فضای بیشتری برای کش و خروجی در نظر بگیرید. بسته‌ها را با کاربر root نسازید. اسکریپت کامل برای عملیات لازم مجوز مدیر سیستم می‌گیرد."),
        code("Install baseline tools and clone", "نصب ابزارهای پایه و کلون", "sudo pacman -Syu --needed git base-devel\ngit clone https://github.com/PersOS-Projects/Pers-OS.git\ncd Pers-OS")
      ] }),
      section("build-iso", "Build the complete ISO", "ساخت ISO کامل", { blocks: [
        p("Run the project's build wrapper from the repository root as a normal user with sudo access. It installs build prerequisites, builds the native Qt apps and Calamares against the current Arch package set, then creates the bootable ISO.", "اسکریپت بیلد پروژه را از ریشهٔ مخزن با کاربر عادی دارای دسترسی sudo اجرا کنید. اسکریپت پیش‌نیازها را نصب می‌کند، برنامه‌های Qt و Calamares را با بسته‌های فعلی آرچ می‌سازد و سپس ISO بوتیبل تولید می‌کند."),
        code("Full build", "بیلد کامل", "bash ./built.sh"),
        p("Look for the generated ISO and SHA256SUMS inside out/. To update a source checkout, use the Git guide first; pulling source does not update the running installed OS.", "فایل ISO ساخته‌شده و SHA256SUMS را در out/ پیدا کنید. برای به‌روزرسانی سورس ابتدا از راهنمای Git استفاده کنید؛ pull کردن سورس سیستم‌عامل نصب‌شده را به‌روزرسانی نمی‌کند.")
      ] }),
      section("make", "Individual build stages", "مراحل جداگانهٔ بیلد", { blocks: [
        { table: { headers: t(["Command", "What it does"], ["دستور", "کاربرد"]), rows: [
          ["make check", t("Source and configuration checks.", "بررسی سورس و تنظیمات.")],
          ["make packages", t("Compile native apps and Calamares using the installed package set.", "ساخت برنامه‌های بومی و Calamares با بسته‌های نصب‌شده.")],
          ["make iso", t("Run the full build pipeline.", "اجرای کامل مراحل بیلد.")],
          ["make iso-only", t("Build the ISO from existing build artifacts; rebuild packages after relevant Arch updates.", "ساخت ISO از خروجی‌های موجود؛ پس از تغییر بسته‌های آرچ، بسته‌ها را دوباره بسازید.")]
        ] } },
        note("The installer package and its runtime libraries must match. If make iso-only rejects missing or outdated artifacts, rebuild the packages instead of bypassing compatibility checks.", "بستهٔ نصب‌کننده و کتابخانه‌های زمان اجرای آن باید هماهنگ باشند. اگر make iso-only خروجی‌های ناقص یا قدیمی را رد کرد، بسته‌ها را دوباره بسازید و بررسی سازگاری را دور نزنید.")
      ] }),
      section("source-tree", "Where things live", "ساختار سورس", { blocks: [
        { table: { headers: t(["Path", "Contents"], ["مسیر", "محتوا"]), rows: [
          ["apps/welcome/", t("Qt/C++ welcome, Store, fonts, emoji, Performance and other native apps.", "برنامه‌های Qt/C++ خوش‌آمدگویی، Store، قلم، ایموجی، Performance و دیگر ابزارها.")],
          ["overlay/", t("Default desktop settings, services and installed files.", "تنظیمات پیش‌فرض دسکتاپ، سرویس‌ها و فایل‌های نصب‌شده.")],
          ["assets/", t("Branding, artwork and cursor source assets.", "هویت بصری، تصاویر و فایل‌های سورس نشانگر.")],
          ["packages.txt", t("Shared ISO package roots.", "بسته‌های پایهٔ مشترک ISO.")],
          ["packaging/", t("Local package recipes, including Calamares.", "دستور ساخت بسته‌های محلی از جمله Calamares.")],
          ["scripts/", t("Build and verification tools.", "ابزارهای بیلد و اعتبارسنجی.")]
        ] } }
      ] }),
      section("verify", "Verify before sharing", "بررسی پیش از انتشار", { blocks: [
        code("Verify the ISO checksum", "بررسی هش ISO", "cd out\nsha256sum --check SHA256SUMS\ncd .."),
        p("Boot the ISO in a disposable virtual machine and test the installer on an empty virtual disk before distributing it. Inspect the project's Actions logs for automated BIOS and UEFI smoke-test results. Passing a boot smoke test does not guarantee a successful disk installation or universal hardware support.", "ISO را در ماشین مجازی آزمایشی بوت کنید و پیش از انتشار، نصب‌کننده را روی دیسک مجازی خالی آزمایش کنید. گزارش‌های Actions پروژه را برای نتایج تست بوت BIOS و UEFI بررسی کنید. موفقیت تست بوت تضمین نصب موفق یا سازگاری با همهٔ سخت‌افزارها نیست.")
      ] })
    ],
    links: [link("Pers OS source and build README", "سورس و راهنمای بیلد پرس او‌اس", repo), link("ISO workflow runs", "اجراهای گردش‌کار ISO", repo + "/actions/workflows/iso.yml")]
  }
];

export const wikiSlugs = guides.map(guide => guide.slug);
export const findGuide = slug => guides.find(guide => guide.slug === slug);
