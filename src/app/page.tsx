"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroCentered from "@/components/sections/hero/HeroCentered";
import TestimonialAboutCard from "@/components/sections/about/TestimonialAboutCard";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import FeatureCardTwentySeven from "@/components/sections/feature/FeatureCardTwentySeven";
import TestimonialCardTwelve from "@/components/sections/testimonial/TestimonialCardTwelve";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { Image, Sparkles, Zap, Flame } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="compact"
      sizing="largeSmall"
      background="floatingGradient"
      cardStyle="glass-depth"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Street Feast"
          navItems={[
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Gallery", id: "gallery" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Order Now",            href: "https://wa.me/917888765732?text=Hi%20Street%20Feast%2C%20I%20want%20to%20place%20an%20order"
          }}
          animateOnLoad={true}
          className="border border-accent/30 backdrop-blur-md"
          navItemClassName="text-foreground hover:text-primary-cta transition-colors"
          buttonClassName="bg-primary-cta hover:bg-red-600 text-primary-cta-text"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCentered
          title="Street Feast – Anime Inspired Asian Street Food"
          description="Authentic Japanese ramen, Korean hot dogs, and handmade dumplings served in a vibrant anime-themed café in the heart of Jalandhar Cantt"
          avatars={[
            {
              src: "http://img.b2bpic.net/free-photo/front-view-asian-noodles-with-eggs-vegetables_23-2148694337.jpg",              alt: "Steaming bowl of authentic ramen"
            },
            {
              src: "http://img.b2bpic.net/free-photo/top-view-delicious-corn-dog_23-2149387969.jpg",              alt: "Crispy Korean corn dog with cheese"
            },
            {
              src: "http://img.b2bpic.net/free-photo/front-view-little-raw-dumplings-with-tomato-sauce-greens-dark-blue-surface-cooking-dinner-dough-dish-meal-cuisine-meat_179666-17522.jpg",              alt: "Pan-fried dumplings with dipping sauce"
            }
          ]}
          avatarText="Taste the Anime Flavor"
          buttons={[
            {
              text: "Order Now",              href: "https://wa.me/917888765732?text=Hi%20Street%20Feast%2C%20I%20want%20to%20place%20an%20order"
            },
            { text: "View Menu", href: "#menu" }
          ]}
          background={{ variant: "downward-rays-static" }}
          buttonAnimation="slide-up"
          className="min-h-screen flex items-center justify-center"
          containerClassName="text-center"
          titleClassName="text-5xl md:text-6xl font-extrabold text-foreground mb-4 tracking-tight"
          descriptionClassName="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-8"
          buttonContainerClassName="flex gap-4 justify-center flex-wrap"
          avatarGroupClassName="mb-8"
        />
      </div>

      <div id="about" data-section="about">
        <TestimonialAboutCard
          tag="Our Story"
          tagIcon={Sparkles}
          title="Street Feast – Where Anime Meets Asian Cuisine"
          description="An anime-themed café serving authentic Japanese and Korean street food including ramen, dumplings, Korean corn dogs, and rice bowls. Experience cozy vibes with board games, perfect for hanging out with friends or enjoying a date."
          subdescription="Located in Jalandhar Cantt, Punjab"
          icon={Sparkles}
          imageSrc="http://img.b2bpic.net/free-photo/digital-art-style-light-lamp-design_23-2151153849.jpg?_wi=1"
          imageAlt="Street Feast anime-themed café interior"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
          className="py-20"
          containerClassName="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          titleClassName="text-4xl md:text-5xl font-extrabold text-foreground"
          descriptionClassName="text-foreground/70 text-lg leading-relaxed mt-4"
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardOne
          title="Popular Menu Items"
          description="Handcrafted Asian street food favorites made fresh to order"
          tag="Best Sellers"
          tagIcon={Flame}
          products={[
            {
              id: "1",              name: "Pan Fried Dumplings",              price: "₹150",              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-japanese-dumplings-assortment_23-2148809860.jpg",              imageAlt: "Crispy pan-fried dumplings with sauce"
            },
            {
              id: "2",              name: "Naruto Spicy Chicken Bowl",              price: "₹280",              imageSrc: "http://img.b2bpic.net/free-vector/traditional-korean-food-restaurant-landing-page-template_23-2149716049.jpg",              imageAlt: "Spicy chicken ramen with naruto topping"
            },
            {
              id: "3",              name: "Katsu Miso Ramen",              price: "₹320",              imageSrc: "http://img.b2bpic.net/free-psd/teriyaki-chicken-bowl-with-rice-broccoli_84443-64842.jpg",              imageAlt: "Crispy katsu ramen with rich miso broth"
            },
            {
              id: "4",              name: "Cheese Melt Ramen",              price: "₹300",              imageSrc: "http://img.b2bpic.net/free-photo/bottom-view-cheesy-bread-cherry-tomatoes-potatoes-plate-wood-board-black-background_140725-106340.jpg",              imageAlt: "Creamy cheese ramen fusion"
            },
            {
              id: "5",              name: "Mozzarella Cheese Korean Hot Dog",              price: "₹220",              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-corn-dogs-soda-assortment_23-2149929394.jpg",              imageAlt: "Crispy Korean hot dog with melted mozzarella"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            {
              text: "Order on WhatsApp",              href: "https://wa.me/917888765732?text=Hi%20Street%20Feast%2C%20I%20want%20to%20order%20food"
            }
          ]}
          containerClassName="py-20"
          textBoxTitleClassName="text-4xl md:text-5xl font-extrabold text-foreground mb-4"
          textBoxDescriptionClassName="text-foreground/70 text-lg mb-12"
        />
      </div>

      <div id="experience" data-section="experience">
        <FeatureCardTwentySeven
          title="The Street Feast Experience"
          description="Immerse yourself in an anime-inspired atmosphere with authentic Asian flavors"
          tag="Vibe Check"
          tagIcon={Zap}
          features={[
            {
              id: "1",              title: "Anime-Themed Café",              descriptions: [
                "Immerse yourself in vibrant anime art and Japanese street aesthetics",                "Neon signs and manga memorabilia throughout the space",                "Instagram-worthy backdrop for every visit"
              ],
              imageSrc: "http://img.b2bpic.net/free-photo/digital-art-style-light-lamp-design_23-2151153849.jpg?_wi=2",              imageAlt: "Anime café atmosphere"
            },
            {
              id: "2",              title: "Board Games & Entertainment",              descriptions: [
                "Play Jenga, chess, cards, and more while you wait",                "Perfect hangout spot for friends",                "Entertainment for every age"
              ],
              imageSrc: "http://img.b2bpic.net/free-photo/traditional-delicious-gulas-dish-arrangement_23-2149072568.jpg?_wi=1",              imageAlt: "Board games and entertainment"
            },
            {
              id: "3",              title: "Authentic Asian Flavors",              descriptions: [
                "Handcrafted recipes inspired by Japanese and Korean traditions",                "Fresh ingredients prepared daily",                "Street food that tastes like Tokyo"
              ],
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-chinese-hot-pot_23-2149529797.jpg?_wi=1",              imageAlt: "Authentic ramen preparation"
            },
            {
              id: "4",              title: "Perfect for Friends & Dates",              descriptions: [
                "Cozy atmosphere for social gatherings",                "Group-friendly portions and sharing options",                "Romantic corner seating available"
              ],
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-dough-bowl-with-sauce-spices-gray-wooden-surface-horizontal-space-text_176474-6257.jpg?_wi=1",              imageAlt: "Shareable menu items"
            }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          containerClassName="py-20"
          textBoxTitleClassName="text-4xl md:text-5xl font-extrabold text-foreground"
          textBoxDescriptionClassName="text-foreground/70 text-lg"
        />
      </div>

      <div id="gallery" data-section="gallery">
        <ProductCardOne
          title="Visual Journey"
          description="Experience the colors, textures, and artistry of Street Feast"
          tag="Gallery"
          tagIcon={Image}
          products={[
            {
              id: "g1",              name: "Ramen Perfection",              price: "Signature Dish",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-chinese-hot-pot_23-2149529797.jpg?_wi=2",              imageAlt: "Steaming bowl of ramen"
            },
            {
              id: "g2",              name: "Dumpling Baskets",              price: "Dim Sum Special",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-dough-bowl-with-sauce-spices-gray-wooden-surface-horizontal-space-text_176474-6257.jpg?_wi=2",              imageAlt: "Steamed dumplings in basket"
            },
            {
              id: "g3",              name: "Korean Hot Dogs",              price: "Street Favorite",              imageSrc: "http://img.b2bpic.net/free-photo/different-type-taiwan-s-traditional-food-gua-bao-red-background_23-2148123758.jpg",              imageAlt: "Crispy Korean corn dog"
            },
            {
              id: "g4",              name: "Food Artistry",              price: "Chef's Presentation",              imageSrc: "http://img.b2bpic.net/free-photo/traditional-delicious-gulas-dish-arrangement_23-2149072568.jpg?_wi=2",              imageAlt: "Beautifully plated Asian cuisine"
            }
          ]}
          gridVariant="two-columns-alternating-heights"
          animationType="scale-rotate"
          textboxLayout="default"
          useInvertedBackground={false}
          containerClassName="py-20"
          textBoxTitleClassName="text-4xl md:text-5xl font-extrabold text-foreground"
          textBoxDescriptionClassName="text-foreground/70 text-lg"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "1",              name: "Ravi Kumar",              imageSrc: "http://img.b2bpic.net/free-photo/front-view-sign-language-concept_23-2148572467.jpg",              imageAlt: "Ravi Kumar"
            },
            {
              id: "2",              name: "Priya Singh",              imageSrc: "http://img.b2bpic.net/free-photo/brunette-woman-with-jumper-blurred-background_1149-531.jpg",              imageAlt: "Priya Singh"
            },
            {
              id: "3",              name: "Aditya & Sneha",              imageSrc: "http://img.b2bpic.net/free-photo/couple-with-sunglasses-posing-street_158538-16715.jpg",              imageAlt: "Aditya and Sneha"
            },
            {
              id: "4",              name: "Vikram Patel",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-young-woman_23-2147823623.jpg",              imageAlt: "Vikram Patel"
            },
            {
              id: "5",              name: "Neha Sharma",              imageSrc: "http://img.b2bpic.net/free-photo/elegant-beautiful-young-woman-dress-room_23-2148068394.jpg",              imageAlt: "Neha Sharma"
            },
            {
              id: "6",              name: "Arjun Mehta",              imageSrc: "http://img.b2bpic.net/free-photo/woman-enjoys-leisure-time-spends-weekend-with-friends-strolls-city-listens-music-happy-about-successfully-passed-exam-smiles-broadly-poses-blurred_273609-54082.jpg",              imageAlt: "Arjun Mehta"
            }
          ]}
          cardTitle="Loved by 500+ customers in Jalandhar – Experience the anime flavor yourself!"
          cardTag="4.8 ⭐ from 79 reviews"
          cardAnimation="slide-up"
          useInvertedBackground={false}
          containerClassName="py-20"
          cardTitleClassName="text-2xl md:text-3xl font-extrabold text-foreground"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Visit Us Today"
          description="Located in Jalandhar Cantt | Open 10 AM – 11 PM Daily\n\nStop by Street Feast for an unforgettable anime-inspired dining experience. Experience Tokyo street vibes in the heart of Punjab."
          inputs={[
            {
              name: "name",              type: "text",              placeholder: "Your Name",              required: true
            },
            {
              name: "phone",              type: "tel",              placeholder: "Phone Number",              required: true
            }
          ]}
          textarea={{
            name: "message",            placeholder: "Special requests or dietary preferences...",            rows: 4,
            required: false
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-vector/flat-india-map-infographics_23-2148854984.jpg"
          imageAlt="Location map"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Chat to Reserve"
          containerClassName="py-20"
          titleClassName="text-4xl md:text-5xl font-extrabold text-foreground"
          descriptionClassName="text-foreground/70 text-lg"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/digital-art-style-light-lamp-design_23-2151153849.jpg?_wi=3"
          imageAlt="Street Feast anime café"
          logoText="Street Feast"
          copyrightText="© 2025 Street Feast | Taste the Anime Flavor"
          columns={[
            {
              title: "Quick Links",              items: [
                { label: "Menu", href: "#menu" },
                { label: "About", href: "#about" },
                { label: "Gallery", href: "#gallery" },
                { label: "Reviews", href: "#testimonials" }
              ]
            },
            {
              title: "Contact Info",              items: [
                { label: "📞 07888765732", href: "tel:07888765732" },
                { label: "📍 Jalandhar Cantt", href: "#contact" },
                { label: "⏰ 10 AM - 11 PM", href: "#" },
                {
                  label: "💬 WhatsApp Order",                  href: "https://wa.me/917888765732"
                }
              ]
            },
            {
              title: "Follow Us",              items: [
                { label: "Instagram", href: "#" },
                { label: "Facebook", href: "#" },
                { label: "TikTok", href: "#" },
                { label: "YouTube", href: "#" }
              ]
            }
          ]}
          containerClassName="bg-gradient-to-b from-background to-card"
          logoTextClassName="text-3xl font-extrabold text-primary-cta mb-8"
        />
      </div>
    </ThemeProvider>
  );
}
