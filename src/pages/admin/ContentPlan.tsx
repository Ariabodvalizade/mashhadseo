import { useState } from 'react';
import { FileText, Search, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';

interface ContentTopic {
  id: number;
  title: string;
  metaDescription: string;
  keywords: string[];
  category: string;
}

const CONTENT_PLAN: ContentTopic[] = [
  // سئو و قیمت‌گذاری (1-25)
  { id: 1, title: "هزینه طراحی سایت در مشهد ۱۴۰۴ - قیمت واقعی + جدول تعرفه", metaDescription: "آخرین قیمت طراحی سایت در مشهد را بررسی کنید. هزینه طراحی سایت فروشگاهی، شرکتی و شخصی با جدول تعرفه به‌روز", keywords: ["هزینه طراحی سایت مشهد", "قیمت طراحی سایت مشهد", "تعرفه طراحی وب"], category: "سئو و بهینه‌سازی" },
  { id: 2, title: "بهترین شرکت سئو در مشهد - معیارهای انتخاب + لیست معتبرترین‌ها", metaDescription: "راهنمای انتخاب بهترین شرکت سئو در مشهد. معیارهای مهم و لیست شرکت‌های معتبر خدمات سئو", keywords: ["بهترین شرکت سئو مشهد", "خدمات سئو مشهد", "آژانس سئو"], category: "سئو و بهینه‌سازی" },
  { id: 3, title: "قیمت سئو سایت در مشهد ۱۴۰۴ - هزینه ماهانه + پکیج‌ها", metaDescription: "هزینه سئو سایت در مشهد چقدر است؟ بررسی قیمت پکیج‌های سئو و هزینه ماهانه", keywords: ["قیمت سئو مشهد", "هزینه سئو سایت", "تعرفه سئو"], category: "سئو و بهینه‌سازی" },
  { id: 4, title: "مدت زمان نتیجه گرفتن از سئو چقدر است؟", metaDescription: "سئو چقدر طول می‌کشد تا نتیجه دهد؟ عوامل موثر بر زمان نتیجه‌گیری و انتظارات واقع‌بینانه", keywords: ["مدت زمان سئو", "نتیجه سئو", "زمان رتبه گرفتن"], category: "سئو و بهینه‌سازی" },
  { id: 5, title: "سئو ارگانیک چیست؟ تفاوت با سئو پولی + مزایا", metaDescription: "سئو ارگانیک چیست و چه تفاوتی با تبلیغات دارد؟ مزایای سئو طبیعی", keywords: ["سئو ارگانیک", "سئو طبیعی", "تفاوت سئو و تبلیغات"], category: "سئو و بهینه‌سازی" },
  { id: 6, title: "انواع سئو - سئو داخلی، خارجی و تکنیکال به زبان ساده", metaDescription: "آشنایی با انواع سئو: On-Page، Off-Page و Technical", keywords: ["انواع سئو", "سئو داخلی", "سئو خارجی", "سئو تکنیکال"], category: "آموزش و راهنما" },
  { id: 7, title: "نکات ساده سئو که هر صاحب کسب‌وکار باید بداند", metaDescription: "۱۰ نکته ساده سئو برای مبتدیان. از انتخاب کلمه کلیدی تا بهینه‌سازی", keywords: ["نکات ساده سئو", "سئو برای مبتدیان", "آموزش سئو"], category: "آموزش و راهنما" },
  { id: 8, title: "نکات پیشرفته سئو - تکنیک‌های حرفه‌ای برای رتبه اول", metaDescription: "تکنیک‌های پیشرفته سئو برای متخصصان. Schema و Core Web Vitals", keywords: ["سئو پیشرفته", "تکنیک‌های سئو", "سئو حرفه‌ای"], category: "سئو و بهینه‌سازی" },
  { id: 9, title: "سئو در سال ۲۰۲۵ - ترندها و تغییرات الگوریتم گوگل", metaDescription: "مهم‌ترین ترندهای سئو در ۲۰۲۵. تغییرات الگوریتم و استراتژی‌های جدید", keywords: ["سئو ۲۰۲۵", "ترندهای سئو", "تغییرات الگوریتم"], category: "اخبار و ترندها" },
  { id: 10, title: "نقش هوش مصنوعی در سئو - آینده بهینه‌سازی", metaDescription: "هوش مصنوعی چگونه سئو را تغییر می‌دهد؟ ابزارهای AI و تاثیر ChatGPT", keywords: ["هوش مصنوعی و سئو", "AI در سئو", "آینده سئو"], category: "اخبار و ترندها" },
  { id: 11, title: "سئو محلی (Local SEO) چیست؟ راهنمای کسب‌وکارهای مشهد", metaDescription: "سئو محلی چیست و چرا برای کسب‌وکارهای مشهد مهم است؟", keywords: ["سئو محلی", "Local SEO", "سئو محلی مشهد"], category: "سئو و بهینه‌سازی" },
  { id: 12, title: "بک‌لینک چیست؟ اهمیت لینک‌سازی در سئو سایت", metaDescription: "بک‌لینک چیست و چرا برای سئو مهم است؟ انواع و روش‌های اصولی", keywords: ["بک لینک چیست", "لینک سازی", "اهمیت بک لینک"], category: "سئو و بهینه‌سازی" },
  { id: 13, title: "سرعت سایت و تاثیر آن بر سئو - ابزارها و بهینه‌سازی", metaDescription: "سرعت سایت چگونه بر رتبه گوگل تاثیر می‌گذارد؟ ابزارهای تست و راهکارها", keywords: ["سرعت سایت", "افزایش سرعت", "Core Web Vitals"], category: "سئو و بهینه‌سازی" },
  { id: 14, title: "لینک داخلی چیست؟ استراتژی Internal Linking", metaDescription: "لینک داخلی چیست و چرا مهم است؟ استراتژی‌های لینک‌دهی داخلی", keywords: ["لینک داخلی", "Internal Linking", "لینک‌دهی"], category: "سئو و بهینه‌سازی" },
  { id: 15, title: "پنالتی گوگل چیست؟ دلایل و راه‌های خروج", metaDescription: "پنالتی گوگل چیست و چرا اتفاق می‌افتد؟ انواع و راهکارهای خروج", keywords: ["پنالتی گوگل", "جریمه گوگل", "خروج از پنالتی"], category: "سئو و بهینه‌سازی" },
  { id: 16, title: "Canonical URL چیست؟ جلوگیری از محتوای تکراری", metaDescription: "تگ Canonical چیست و چگونه استفاده کنیم؟ حل مشکل محتوای تکراری", keywords: ["Canonical URL", "محتوای تکراری", "تگ کنونیکال"], category: "سئو و بهینه‌سازی" },
  { id: 17, title: "Schema Markup چیست؟ راهنمای داده‌های ساختاریافته", metaDescription: "Schema Markup چیست و چگونه پیاده‌سازی کنیم؟ تاثیر بر سئو", keywords: ["Schema Markup", "داده ساختاریافته", "Rich Snippets"], category: "سئو و بهینه‌سازی" },
  { id: 18, title: "Mobile-First Indexing چیست؟ اهمیت طراحی واکنش‌گرا", metaDescription: "Mobile-First Indexing گوگل چیست؟ تاثیر بر رتبه‌بندی موبایل", keywords: ["Mobile First Indexing", "طراحی واکنش‌گرا", "سئو موبایل"], category: "سئو و بهینه‌سازی" },
  { id: 19, title: "E-E-A-T چیست؟ تجربه، تخصص و اعتبار در سئو", metaDescription: "E-E-A-T گوگل چیست؟ Experience، Expertise و تاثیر بر رتبه", keywords: ["E-E-A-T", "اعتبار سایت", "تخصص در سئو"], category: "سئو و بهینه‌سازی" },
  { id: 20, title: "لینک نوفالو (Nofollow) چیست؟ کاربرد در سئو", metaDescription: "لینک Nofollow چیست و چه کاربردی دارد؟ تفاوت با Dofollow", keywords: ["Nofollow", "نوفالو", "انواع لینک"], category: "سئو و بهینه‌سازی" },
  { id: 21, title: "Core Web Vitals چیست؟ LCP، FID و CLS به زبان ساده", metaDescription: "Core Web Vitals گوگل چیست؟ معیارها و نحوه بهبود عملکرد", keywords: ["Core Web Vitals", "LCP", "FID", "CLS"], category: "سئو و بهینه‌سازی" },
  { id: 22, title: "تحلیل رقبا در سئو - چگونه رقبا را بررسی کنیم", metaDescription: "نحوه تحلیل رقبا در سئو. ابزارها و استراتژی رقابتی", keywords: ["تحلیل رقبا", "بررسی رقیب", "استراتژی رقابتی"], category: "سئو و بهینه‌سازی" },
  { id: 23, title: "UX و سئو - تاثیر تجربه کاربری بر رتبه‌بندی", metaDescription: "ارتباط UX و سئو چیست؟ تجربه کاربری و تاثیر بر گوگل", keywords: ["UX و سئو", "تجربه کاربری", "بهینه‌سازی"], category: "سئو و بهینه‌سازی" },
  { id: 24, title: "اهمیت محتوای با کیفیت در سئو - چگونه بنویسیم", metaDescription: "محتوای با کیفیت چیست؟ اصول تولید محتوا و بهینه‌سازی", keywords: ["محتوای سئو شده", "تولید محتوا", "محتوای کیفی"], category: "سئو و بهینه‌سازی" },
  { id: 25, title: "کلمه کلیدی چیست؟ راهنمای تحقیق و انتخاب کیورد", metaDescription: "کلمه کلیدی چیست و چگونه انتخاب کنیم؟ ابزارهای تحقیق", keywords: ["کلمه کلیدی", "تحقیق کلمات", "انتخاب کیورد"], category: "آموزش و راهنما" },
  
  // طراحی وبسایت مشهد (26-50)
  { id: 26, title: "طراحی سایت فروشگاهی در مشهد - هزینه + امکانات", metaDescription: "طراحی سایت فروشگاهی حرفه‌ای در مشهد با درگاه پرداخت و مدیریت موجودی", keywords: ["طراحی سایت فروشگاهی مشهد", "فروشگاه اینترنتی"], category: "طراحی وبسایت" },
  { id: 27, title: "طراحی سایت شرکتی در مشهد - قیمت + امکانات ضروری", metaDescription: "طراحی سایت شرکتی حرفه‌ای در مشهد با طراحی مدرن و سئو شده", keywords: ["طراحی سایت شرکتی مشهد", "سایت سازمانی"], category: "طراحی وبسایت" },
  { id: 28, title: "طراحی سایت وردپرسی در مشهد - مزایا و هزینه", metaDescription: "طراحی سایت وردپرسی حرفه‌ای در مشهد. چرا وردپرس؟", keywords: ["طراحی سایت وردپرسی مشهد", "WordPress مشهد"], category: "طراحی وبسایت" },
  { id: 29, title: "تفاوت طراحی سایت وردپرس و کدنویسی اختصاصی", metaDescription: "مقایسه وردپرس و کدنویسی اختصاصی. کدام مناسب‌تر است؟", keywords: ["وردپرس یا کدنویسی", "طراحی اختصاصی"], category: "طراحی وبسایت" },
  { id: 30, title: "طراحی سایت رستوران و کافی‌شاپ در مشهد", metaDescription: "طراحی سایت رستوران با سیستم رزرو و منوی دیجیتال", keywords: ["طراحی سایت رستوران مشهد", "منو آنلاین"], category: "طراحی وبسایت" },
  { id: 31, title: "طراحی سایت پزشکی در مشهد - نوبت‌دهی آنلاین", metaDescription: "طراحی سایت پزشکی و کلینیک با سیستم نوبت‌دهی آنلاین", keywords: ["طراحی سایت پزشکی مشهد", "نوبت دهی آنلاین"], category: "طراحی وبسایت" },
  { id: 32, title: "طراحی سایت آموزشگاه در مشهد - ثبت‌نام + LMS", metaDescription: "طراحی سایت آموزشگاه با سیستم ثبت‌نام و پنل دانش‌آموزان", keywords: ["طراحی سایت آموزشگاه مشهد", "LMS"], category: "طراحی وبسایت" },
  { id: 33, title: "طراحی سایت مبلمان و دکوراسیون در مشهد", metaDescription: "طراحی سایت فروشگاه مبلمان با گالری تصاویر و فیلتر", keywords: ["طراحی سایت مبلمان مشهد", "دکوراسیون"], category: "طراحی وبسایت" },
  { id: 34, title: "طراحی سایت مشاور املاک در مشهد - جستجوی پیشرفته", metaDescription: "طراحی سایت مشاور املاک با سیستم ثبت ملک و نقشه", keywords: ["طراحی سایت املاک مشهد", "آگهی ملک"], category: "طراحی وبسایت" },
  { id: 35, title: "طراحی سایت صنعتی و کارخانه در مشهد", metaDescription: "طراحی سایت صنعتی با کاتالوگ محصولات و معرفی خط تولید", keywords: ["طراحی سایت صنعتی مشهد", "سایت کارخانه"], category: "طراحی وبسایت" },
  { id: 36, title: "طراحی سایت گردشگری و هتل در مشهد - رزرو آنلاین", metaDescription: "طراحی سایت هتل و اقامتگاه با سیستم رزرو آنلاین", keywords: ["طراحی سایت هتل مشهد", "رزرو آنلاین"], category: "طراحی وبسایت" },
  { id: 37, title: "طراحی سایت وکیل و موسسه حقوقی در مشهد", metaDescription: "طراحی سایت وکلا با فرم مشاوره آنلاین و معرفی خدمات", keywords: ["طراحی سایت وکیل مشهد", "سایت حقوقی"], category: "طراحی وبسایت" },
  { id: 38, title: "طراحی سایت لوازم خانگی در مشهد - فروشگاه آنلاین", metaDescription: "طراحی سایت فروشگاه لوازم خانگی با مقایسه و گارانتی", keywords: ["طراحی سایت لوازم خانگی مشهد"], category: "طراحی وبسایت" },
  { id: 39, title: "طراحی سایت داروخانه در مشهد - فروش آنلاین دارو", metaDescription: "طراحی سایت داروخانه آنلاین با سفارش و نسخه‌پیچی", keywords: ["طراحی سایت داروخانه مشهد", "دارو آنلاین"], category: "طراحی وبسایت" },
  { id: 40, title: "طراحی سایت چندزبانه در مشهد - صادرات", metaDescription: "طراحی سایت چندزبانه برای صادرکنندگان و مشتریان خارجی", keywords: ["طراحی سایت چندزبانه مشهد", "صادرات"], category: "طراحی وبسایت" },
  { id: 41, title: "طراحی سایت نمایندگی بیمه در مشهد - استعلام آنلاین", metaDescription: "طراحی سایت بیمه با استعلام آنلاین و مقایسه بیمه‌ها", keywords: ["طراحی سایت بیمه مشهد", "استعلام بیمه"], category: "طراحی وبسایت" },
  { id: 42, title: "طراحی سایت عکاسی و استودیو در مشهد", metaDescription: "طراحی سایت عکاسان با گالری کارها و رزرو آنلاین", keywords: ["طراحی سایت عکاسی مشهد", "گالری عکس"], category: "طراحی وبسایت" },
  { id: 43, title: "طراحی سایت آژانس تبلیغاتی در مشهد", metaDescription: "طراحی سایت آژانس تبلیغاتی با پرتفولیو و خدمات", keywords: ["طراحی سایت تبلیغاتی مشهد", "آژانس"], category: "طراحی وبسایت" },
  { id: 44, title: "طراحی سایت صرافی و خدمات ارزی در مشهد", metaDescription: "طراحی سایت صرافی با نرخ لحظه‌ای و سفارش آنلاین", keywords: ["طراحی سایت صرافی مشهد", "نرخ ارز"], category: "طراحی وبسایت" },
  { id: 45, title: "طراحی سایت فروشگاه لباس و پوشاک در مشهد", metaDescription: "طراحی سایت پوشاک با فیلتر سایز و رنگ و زوم تصویر", keywords: ["طراحی سایت پوشاک مشهد", "فروشگاه لباس"], category: "طراحی وبسایت" },
  { id: 46, title: "طراحی سایت فروشگاه طلا و جواهر در مشهد", metaDescription: "طراحی سایت طلافروشی با کاتالوگ و قیمت روز طلا", keywords: ["طراحی سایت طلا مشهد", "فروشگاه جواهر"], category: "طراحی وبسایت" },
  { id: 47, title: "طراحی سایت خدماتی در مشهد - فرم درخواست", metaDescription: "طراحی سایت شرکت خدماتی با معرفی خدمات و پرتفولیو", keywords: ["طراحی سایت خدماتی مشهد"], category: "طراحی وبسایت" },
  { id: 48, title: "طراحی سایت شرکت حمل‌ونقل و باربری در مشهد", metaDescription: "طراحی سایت باربری با استعلام قیمت و رهگیری بار", keywords: ["طراحی سایت باربری مشهد", "حمل و نقل"], category: "طراحی وبسایت" },
  { id: 49, title: "طراحی سایت شرکت IT و فناوری در مشهد", metaDescription: "طراحی سایت شرکت فناوری با خدمات و پروژه‌ها", keywords: ["طراحی سایت IT مشهد", "فناوری"], category: "طراحی وبسایت" },
  { id: 50, title: "طراحی سایت فروشگاه عطر و ادکلن در مشهد", metaDescription: "طراحی سایت فروشگاه عطر با دسته‌بندی برندها", keywords: ["طراحی سایت عطر مشهد", "فروشگاه ادکلن"], category: "طراحی وبسایت" },
  
  // کسب‌وکارها و وبسایت (51-75)
  { id: 51, title: "چگونه داشتن وبسایت به فروشگاه روسری در مشهد کمک می‌کند", metaDescription: "مزایای طراحی سایت برای فروشگاه روسری. افزایش فروش و جذب مشتری", keywords: ["سایت روسری مشهد", "طراحی سایت پوشاک"], category: "بازاریابی دیجیتال" },
  { id: 52, title: "چگونه داشتن وبسایت به آژانس مسافرتی در مشهد کمک می‌کند", metaDescription: "مزایای سایت برای آژانس مسافرتی. رزرو آنلاین و جذب گردشگران", keywords: ["سایت آژانس مسافرتی مشهد", "رزرو تور"], category: "بازاریابی دیجیتال" },
  { id: 53, title: "چگونه داشتن وبسایت به سالن زیبایی در مشهد کمک می‌کند", metaDescription: "مزایای سایت برای سالن زیبایی. نوبت‌دهی آنلاین و گالری کارها", keywords: ["سایت سالن زیبایی مشهد", "آرایشگاه"], category: "بازاریابی دیجیتال" },
  { id: 54, title: "چگونه داشتن وبسایت به کسب‌وکار زعفران مشهد کمک می‌کند", metaDescription: "طراحی سایت فروش زعفران. صادرات آنلاین و جذب مشتری خارجی", keywords: ["سایت زعفران مشهد", "فروش زعفران"], category: "بازاریابی دیجیتال" },
  { id: 55, title: "چگونه داشتن وبسایت به تعمیرگاه خودرو در مشهد کمک می‌کند", metaDescription: "مزایای سایت برای تعمیرگاه. نوبت‌دهی و جذب مشتری جدید", keywords: ["سایت تعمیرگاه مشهد", "نوبت دهی"], category: "بازاریابی دیجیتال" },
  { id: 56, title: "چگونه داشتن وبسایت به فروشگاه فرش در مشهد کمک می‌کند", metaDescription: "مزایای سایت برای فرش‌فروشی. فروش آنلاین و صادرات", keywords: ["سایت فرش مشهد", "فروش آنلاین فرش"], category: "بازاریابی دیجیتال" },
  { id: 57, title: "چگونه داشتن وبسایت به باشگاه ورزشی در مشهد کمک می‌کند", metaDescription: "مزایای سایت برای باشگاه. ثبت‌نام آنلاین و عضوگیری", keywords: ["سایت باشگاه ورزشی مشهد", "فیتنس"], category: "بازاریابی دیجیتال" },
  { id: 58, title: "چگونه داشتن وبسایت به خشکشویی در مشهد کمک می‌کند", metaDescription: "مزایای سایت برای خشکشویی. سفارش آنلاین و پیگیری", keywords: ["سایت خشکشویی مشهد", "سفارش شستشو"], category: "بازاریابی دیجیتال" },
  { id: 59, title: "چگونه داشتن وبسایت به مطب دندانپزشکی در مشهد کمک می‌کند", metaDescription: "مزایای سایت برای دندانپزشکی. نوبت‌دهی و جذب بیمار", keywords: ["سایت دندانپزشکی مشهد", "نوبت دهی"], category: "بازاریابی دیجیتال" },
  { id: 60, title: "چگونه داشتن وبسایت به چاپخانه در مشهد کمک می‌کند", metaDescription: "مزایای سایت برای چاپخانه. سفارش آنلاین و استعلام قیمت", keywords: ["سایت چاپخانه مشهد", "سفارش چاپ"], category: "بازاریابی دیجیتال" },
  { id: 61, title: "چگونه داشتن وبسایت به گل‌فروشی در مشهد کمک می‌کند", metaDescription: "مزایای سایت برای گل‌فروشی. سفارش آنلاین و ارسال گل", keywords: ["سایت گل فروشی مشهد", "سفارش گل"], category: "بازاریابی دیجیتال" },
  { id: 62, title: "چگونه داشتن وبسایت به نمایشگاه خودرو در مشهد کمک می‌کند", metaDescription: "مزایای سایت برای نمایشگاه خودرو. آگهی و مقایسه خودرو", keywords: ["سایت نمایشگاه خودرو مشهد"], category: "بازاریابی دیجیتال" },
  { id: 63, title: "چگونه داشتن وبسایت به کترینگ و تشریفات در مشهد کمک می‌کند", metaDescription: "مزایای سایت برای کترینگ. منو آنلاین و رزرو مراسم", keywords: ["سایت کترینگ مشهد", "تشریفات"], category: "بازاریابی دیجیتال" },
  { id: 64, title: "چگونه داشتن وبسایت به آموزشگاه موسیقی در مشهد کمک می‌کند", metaDescription: "مزایای سایت برای آموزشگاه موسیقی. ثبت‌نام و کلاس آنلاین", keywords: ["سایت آموزشگاه موسیقی مشهد"], category: "بازاریابی دیجیتال" },
  { id: 65, title: "چگونه داشتن وبسایت به تاسیسات و لوله‌کشی در مشهد کمک می‌کند", metaDescription: "مزایای سایت برای خدمات تاسیسات. درخواست آنلاین", keywords: ["سایت تاسیسات مشهد", "لوله کشی"], category: "بازاریابی دیجیتال" },
  { id: 66, title: "چگونه فروشگاه اینترنتی را به فروش برسانیم؟ ۱۵ راهکار عملی", metaDescription: "راهکارهای افزایش فروش فروشگاه اینترنتی از سئو تا تبلیغات", keywords: ["افزایش فروش فروشگاه اینترنتی", "فروش آنلاین"], category: "بازاریابی دیجیتال" },
  { id: 67, title: "نرخ تبدیل (Conversion Rate) چیست؟ راهکارهای افزایش فروش", metaDescription: "نرخ تبدیل چیست و چگونه بهبود دهیم؟ ۱۰ راهکار عملی", keywords: ["نرخ تبدیل", "افزایش فروش سایت", "CRO"], category: "بازاریابی دیجیتال" },
  { id: 68, title: "چگونه وبسایت طراحی کنیم؟ راهنمای گام به گام ۱۴۰۴", metaDescription: "راهنمای کامل طراحی وبسایت از صفر. دامنه، هاست و پلتفرم", keywords: ["چگونه وبسایت بسازیم", "آموزش طراحی سایت"], category: "آموزش و راهنما" },
  { id: 69, title: "طراحی سایت کلینیک دامپزشکی در مشهد", metaDescription: "طراحی سایت دامپزشکی با نوبت‌دهی و فروشگاه لوازم", keywords: ["طراحی سایت دامپزشکی مشهد"], category: "طراحی وبسایت" },
  { id: 70, title: "طراحی سایت موسسه ترجمه در مشهد - سفارش آنلاین", metaDescription: "طراحی سایت ترجمه با سفارش آنلاین و استعلام قیمت", keywords: ["طراحی سایت ترجمه مشهد"], category: "طراحی وبسایت" },
  { id: 71, title: "طراحی سایت فروشگاه موبایل در مشهد", metaDescription: "طراحی سایت موبایل با مقایسه گوشی و فیلتر پیشرفته", keywords: ["طراحی سایت موبایل مشهد"], category: "طراحی وبسایت" },
  { id: 72, title: "طراحی سایت ساختمانی و پیمانکاری در مشهد", metaDescription: "طراحی سایت شرکت ساختمانی با پروژه‌ها و گالری", keywords: ["طراحی سایت ساختمانی مشهد"], category: "طراحی وبسایت" },
  { id: 73, title: "مزایای داشتن وبسایت برای کسب‌وکارهای کوچک", metaDescription: "چرا کسب‌وکارهای کوچک به وبسایت نیاز دارند؟ ۱۰ دلیل", keywords: ["مزایای وبسایت", "کسب‌وکار کوچک"], category: "بازاریابی دیجیتال" },
  { id: 74, title: "هزینه نگهداری سایت چقدر است؟ هاست، دامنه و بروزرسانی", metaDescription: "هزینه‌های سالانه نگهداری وبسایت. هاست، SSL و پشتیبانی", keywords: ["هزینه نگهداری سایت", "هاست", "دامنه"], category: "طراحی وبسایت" },
  { id: 75, title: "چگونه یک سایت موفق بسازیم؟ ۷ اصل مهم", metaDescription: "اصول طراحی سایت موفق. UX، سرعت و محتوای کیفی", keywords: ["سایت موفق", "طراحی سایت حرفه‌ای"], category: "طراحی وبسایت" },
  
  // آموزش و ابزارها (76-100)
  { id: 76, title: "آموزش گوگل سرچ کنسول - راهنمای کامل برای مبتدیان", metaDescription: "آموزش کامل Google Search Console از صفر تا پیشرفته", keywords: ["آموزش سرچ کنسول", "گوگل سرچ کنسول"], category: "آموزش و راهنما" },
  { id: 77, title: "چگونه در گوگل مپ ثبت کنیم؟ راهنمای Google My Business", metaDescription: "آموزش ثبت کسب‌وکار در گوگل مپ و بهینه‌سازی پروفایل", keywords: ["ثبت در گوگل مپ", "گوگل مای بیزینس"], category: "آموزش و راهنما" },
  { id: 78, title: "گوگل آنالیتیکس چیست؟ آموزش نصب و استفاده GA4", metaDescription: "آموزش کامل Google Analytics 4. نصب، تنظیم و تحلیل", keywords: ["گوگل آنالیتیکس", "آموزش GA4", "تحلیل سایت"], category: "آموزش و راهنما" },
  { id: 79, title: "گزارش Coverage در سرچ کنسول - رفع خطاهای ایندکس", metaDescription: "آموزش گزارش Coverage در سرچ کنسول و رفع خطاها", keywords: ["گزارش Coverage", "خطای ایندکس"], category: "آموزش و راهنما" },
  { id: 80, title: "گزارش Performance در سرچ کنسول - تحلیل کلیک و نمایش", metaDescription: "آموزش گزارش Performance. تحلیل کلیک، CTR و موقعیت", keywords: ["گزارش Performance", "کلیک و نمایش"], category: "آموزش و راهنما" },
  { id: 81, title: "تگ‌های هدینگ (H1-H6) و اهمیت آن در سئو", metaDescription: "تگ‌های H1 تا H6 چیست و چگونه استفاده کنیم؟", keywords: ["تگ هدینگ", "H1 در سئو", "ساختار عناوین"], category: "آموزش و راهنما" },
  { id: 82, title: "متا دیسکریپشن چیست؟ نحوه نوشتن توضیحات متای جذاب", metaDescription: "متا دیسکریپشن چیست و چگونه بنویسیم؟ تاثیر بر CTR", keywords: ["متا دیسکریپشن", "توضیحات متا"], category: "آموزش و راهنما" },
  { id: 83, title: "نقشه سایت (Sitemap) چیست؟ راهنمای ایجاد و ثبت", metaDescription: "Sitemap چیست و چرا مهم است؟ نحوه ایجاد XML Sitemap", keywords: ["نقشه سایت", "Sitemap", "XML Sitemap"], category: "آموزش و راهنما" },
  { id: 84, title: "Robots.txt چیست؟ راهنمای تنظیم فایل ربات", metaDescription: "فایل Robots.txt چیست و چگونه تنظیم کنیم؟", keywords: ["Robots.txt", "فایل ربات", "ایندکس گوگل"], category: "آموزش و راهنما" },
  { id: 85, title: "بهینه‌سازی تصاویر برای سئو - Alt Text و فشرده‌سازی", metaDescription: "نحوه بهینه‌سازی تصاویر برای سئو. Alt Text و فرمت مناسب", keywords: ["سئو تصاویر", "بهینه سازی عکس", "Alt Text"], category: "آموزش و راهنما" },
  { id: 86, title: "بهترین ابزارهای سئو رایگان در سال ۱۴۰۴", metaDescription: "معرفی ابزارهای رایگان سئو برای تحلیل و بهینه‌سازی سایت", keywords: ["ابزار سئو رایگان", "ابزارهای سئو"], category: "آموزش و راهنما" },
  { id: 87, title: "ابزار Screaming Frog چیست؟ آموزش استفاده", metaDescription: "آموزش ابزار Screaming Frog برای آنالیز سئوی تکنیکال", keywords: ["Screaming Frog", "آنالیز سئو"], category: "آموزش و راهنما" },
  { id: 88, title: "آموزش Ahrefs - راهنمای جامع برای مبتدیان", metaDescription: "آموزش استفاده از Ahrefs برای تحقیق کلمات کلیدی و بک‌لینک", keywords: ["آموزش Ahrefs", "ابزار سئو"], category: "آموزش و راهنما" },
  { id: 89, title: "آموزش SEMrush - تحلیل رقبا و کلمات کلیدی", metaDescription: "آموزش SEMrush برای تحلیل رقبا، کلمات کلیدی و رتبه‌بندی", keywords: ["آموزش SEMrush", "تحلیل رقبا"], category: "آموزش و راهنما" },
  { id: 90, title: "PageSpeed Insights چیست؟ بهبود سرعت سایت", metaDescription: "آموزش ابزار PageSpeed Insights و بهبود امتیاز سرعت", keywords: ["PageSpeed Insights", "سرعت سایت"], category: "آموزش و راهنما" },
  { id: 91, title: "ابزار GTmetrix چیست؟ تست و بهبود سرعت سایت", metaDescription: "آموزش GTmetrix برای تست سرعت و بهینه‌سازی عملکرد", keywords: ["GTmetrix", "تست سرعت سایت"], category: "آموزش و راهنما" },
  { id: 92, title: "پلاگین Yoast SEO چیست؟ آموزش تنظیمات وردپرس", metaDescription: "آموزش کامل پلاگین Yoast SEO برای سایت‌های وردپرسی", keywords: ["Yoast SEO", "سئو وردپرس"], category: "آموزش و راهنما" },
  { id: 93, title: "پلاگین Rank Math چیست؟ مقایسه با Yoast SEO", metaDescription: "آموزش Rank Math و مقایسه با Yoast. کدام بهتر است؟", keywords: ["Rank Math", "پلاگین سئو وردپرس"], category: "آموزش و راهنما" },
  { id: 94, title: "Google Trends چیست؟ کشف ترندهای جستجو", metaDescription: "آموزش Google Trends برای کشف موضوعات داغ و ترندها", keywords: ["Google Trends", "ترند جستجو"], category: "آموزش و راهنما" },
  { id: 95, title: "ابزار Keyword Planner گوگل - تحقیق کلمات کلیدی رایگان", metaDescription: "آموزش Google Keyword Planner برای تحقیق کلمات کلیدی", keywords: ["Keyword Planner", "تحقیق کلمه کلیدی"], category: "آموزش و راهنما" },
  { id: 96, title: "آموزش لینک‌سازی اصولی - Guest Post و Outreach", metaDescription: "راهنمای لینک‌سازی اصولی. Guest Post، Outreach و HARO", keywords: ["لینک‌سازی", "Guest Post", "بک لینک"], category: "آموزش و راهنما" },
  { id: 97, title: "آموزش تولید محتوای سئو شده - ۱۰ نکته کلیدی", metaDescription: "نحوه نوشتن محتوای سئو شده. ساختار، کلمات کلیدی و خوانایی", keywords: ["تولید محتوا سئو شده", "نوشتن محتوا"], category: "آموزش و راهنما" },
  { id: 98, title: "آموزش سئو تصاویر و ویدیو - Image و Video SEO", metaDescription: "نحوه بهینه‌سازی تصاویر و ویدیوها برای موتورهای جستجو", keywords: ["سئو تصاویر", "سئو ویدیو", "Image SEO"], category: "آموزش و راهنما" },
  { id: 99, title: "آموزش سئو صفحات محصول فروشگاه اینترنتی", metaDescription: "نحوه بهینه‌سازی صفحات محصول برای رتبه‌بندی بهتر", keywords: ["سئو محصول", "سئو فروشگاه اینترنتی"], category: "آموزش و راهنما" },
  { id: 100, title: "چک‌لیست کامل سئو سایت - ۵۰ نکته ضروری", metaDescription: "چک‌لیست جامع سئو برای بررسی و بهینه‌سازی سایت", keywords: ["چک‌لیست سئو", "آدیت سئو", "بررسی سایت"], category: "آموزش و راهنما" },
];

const CATEGORIES = ['همه', 'سئو و بهینه‌سازی', 'طراحی وبسایت', 'بازاریابی دیجیتال', 'آموزش و راهنما', 'اخبار و ترندها'];

const ContentPlan = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('همه');
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const filteredTopics = CONTENT_PLAN.filter(topic => {
    const matchesSearch = topic.title.includes(search) || 
                         topic.metaDescription.includes(search) ||
                         topic.keywords.some(k => k.includes(search));
    const matchesCategory = selectedCategory === 'همه' || topic.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const copyToClipboard = async (topic: ContentTopic) => {
    const text = `عنوان: ${topic.title}\n\nمتا دیسکریپشن: ${topic.metaDescription}\n\nکلمات کلیدی: ${topic.keywords.join('، ')}`;
    await navigator.clipboard.writeText(text);
    setCopiedId(topic.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getCategoryColor = (category: string) => {
    switch(category) {
      case 'سئو و بهینه‌سازی': return 'bg-blue-100 text-blue-700';
      case 'طراحی وبسایت': return 'bg-purple-100 text-purple-700';
      case 'بازاریابی دیجیتال': return 'bg-green-100 text-green-700';
      case 'آموزش و راهنما': return 'bg-yellow-100 text-yellow-700';
      case 'اخبار و ترندها': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
          <FileText className="h-7 w-7 text-blue-600" />
          کانتنت پلن
        </h1>
        <p className="text-slate-500 mt-1">۱۰۰ موضوع آماده برای تولید محتوا</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="جستجو در موضوعات..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pr-12 pl-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
            />
          </div>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === cat 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-100">
          <span className="text-sm text-slate-500">
            نمایش <span className="font-bold text-slate-700">{filteredTopics.length}</span> از {CONTENT_PLAN.length} موضوع
          </span>
        </div>
      </div>

      {/* Topics List */}
      <div className="space-y-3">
        {filteredTopics.map((topic) => (
          <div 
            key={topic.id}
            className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div 
              className="p-4 cursor-pointer"
              onClick={() => setExpandedId(expandedId === topic.id ? null : topic.id)}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-bold text-blue-600">#{topic.id}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(topic.category)}`}>
                      {topic.category}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-800 leading-relaxed">{topic.title}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      copyToClipboard(topic);
                    }}
                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="کپی"
                  >
                    {copiedId === topic.id ? <Check className="h-5 w-5 text-green-600" /> : <Copy className="h-5 w-5" />}
                  </button>
                  {expandedId === topic.id ? (
                    <ChevronUp className="h-5 w-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-400" />
                  )}
                </div>
              </div>
            </div>

            {/* Expanded Content */}
            {expandedId === topic.id && (
              <div className="px-4 pb-4 border-t border-slate-100 pt-4 bg-slate-50">
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">متا دیسکریپشن</label>
                    <p className="mt-1 text-slate-700 bg-white p-3 rounded-lg border border-slate-200">
                      {topic.metaDescription}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">کلمات کلیدی</label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {topic.keywords.map((keyword, idx) => (
                        <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredTopics.length === 0 && (
        <div className="text-center py-12 text-slate-500">
          موضوعی با این فیلترها یافت نشد
        </div>
      )}
    </div>
  );
};

export default ContentPlan;
