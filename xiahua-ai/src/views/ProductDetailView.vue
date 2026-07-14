<template>
  <div class="bg-white">
    <!-- Hero -->
    <section class="pd-hero">
      <div class="absolute inset-0 circuit-bg opacity-20"></div>
      <div class="absolute inset-0 dot-grid opacity-30"></div>
      <div class="absolute -top-20 -left-20 w-64 h-64 bg-primary-400/30 rounded-full blur-3xl opacity-40"></div>
      <div class="absolute -bottom-20 -right-20 w-64 h-64 bg-secondary-400/30 rounded-full blur-3xl opacity-40"></div>
      <div class="container-custom relative z-10 pt-8 pb-16 md:pb-20">
        <nav class="flex items-center text-sm text-white/70 mb-10 flex-wrap gap-1">
          <router-link to="/" class="hover:text-white transition-colors">{{ t('nav.home') }}</router-link>
          <span class="mx-2 text-white/40">/</span>
          <router-link to="/products" class="hover:text-white transition-colors">{{ t('nav.products') }}</router-link>
          <span class="mx-2 text-white/40">/</span>
          <span class="text-white/90">{{ product.title }}</span>
        </nav>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span class="pd-eyebrow">{{ t('productDetail.enterpriseBadge') }}</span>
            <div class="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-white/20 backdrop-blur-sm border border-white/20 text-white text-xs font-medium tracking-wide">
              <span class="inline-block w-1.5 h-1.5 rounded-full bg-white mr-1.5"></span>
              {{ getCategoryName(product.categoryId) }}
            </div>
            <h1 class="text-4xl md:text-5xl lg:text-[3.25rem] font-bold text-white leading-[1.1] tracking-tight mb-6">
              {{ product.title }}
            </h1>
            <p class="text-white/85 text-lg md:text-xl leading-relaxed max-w-xl mb-10">
              {{ product.shortDescription }}
            </p>
            <div class="flex flex-wrap gap-3">
              <router-link
                to="/about"
                class="inline-flex items-center px-6 py-3 bg-white text-primary-600 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors shadow-lg"
              >
                {{ t('productDetail.contactSales') }}
              </router-link>
              <a
                v-if="hasDemoUrl"
                :href="product.demoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center px-6 py-3 border border-white/30 text-white rounded-lg font-medium text-sm hover:bg-white/10 transition-colors"
              >
                {{ product.isFree ? t('productDetail.tryNow') : t('productDetail.viewDemo') }}
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <button
                @click="scrollToSection('overview')"
                class="inline-flex items-center px-6 py-3 text-white/70 rounded-lg font-medium text-sm hover:text-white transition-colors"
              >
                {{ t('productDetail.getStarted') }} →
              </button>
            </div>
          </div>

          <div class="relative">
            <div class="aspect-[16/10] rounded-2xl overflow-hidden ring-1 ring-white/20 shadow-2xl">
              <img :src="activeImage" :alt="product.title" class="w-full h-full object-cover" />
            </div>
            <div v-if="product.images.length > 1" class="flex gap-2 mt-4">
              <button
                v-for="(image, index) in product.images"
                :key="index"
                @click="activeImageIndex = index"
                class="w-14 h-10 rounded-lg overflow-hidden ring-2 transition-all"
                :class="activeImageIndex === index ? 'ring-white opacity-100' : 'ring-transparent opacity-50 hover:opacity-80'"
              >
                <img :src="image" :alt="`${product.title} ${index + 1}`" class="w-full h-full object-cover" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Metrics strip -->
    <section class="pd-metrics-strip">
      <div class="container-custom py-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <div v-for="metric in heroMetrics" :key="metric.label" class="text-center md:text-left">
            <div class="pd-metric-value">{{ metric.value }}</div>
            <div class="pd-metric-label">{{ metric.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sticky nav -->
    <nav class="sticky top-0 z-30 bg-white/95 backdrop-blur-lg border-b border-gray-200">
      <div class="container-custom">
        <div class="flex overflow-x-auto hide-scrollbar gap-8">
          <button
            v-for="section in visibleSections"
            :key="section.id"
            @click="scrollToSection(section.id)"
            class="pd-nav-link"
            :class="{ active: activeSection === section.id }"
          >
            {{ t(section.label) }}
          </button>
        </div>
      </div>
    </nav>

    <!-- Main + Sidebar -->
    <div class="container-custom">
      <div class="xl:grid xl:grid-cols-[1fr_300px] xl:gap-16">
        <main class="min-w-0">

          <!-- Overview -->
          <section id="overview" class="py-20 border-b border-gray-100">
            <span class="pd-eyebrow !text-primary-600">{{ t('productDetail.sections.overview') }}</span>
            <h2 class="pd-section-title">{{ t('productDetail.productIntro') }}</h2>
            <p class="pd-section-desc !max-w-3xl">{{ product.detailedDescription }}</p>
            <div v-if="product.htmlContent" class="prose-product mt-10 max-w-3xl" v-html="product.htmlContent"></div>
          </section>

          <!-- Features -->
          <section v-if="product.features.length" id="features" class="py-20 border-b border-gray-100">
            <span class="pd-eyebrow !text-primary-600">{{ t('productDetail.sections.features') }}</span>
            <h2 class="pd-section-title">{{ t('productDetail.coreFeatures') }}</h2>
            <p class="pd-section-desc">{{ t('productDetail.featuresDesc') }}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12">
              <div
                v-for="(feature, index) in product.features"
                :key="index"
                class="pd-feature-card"
                :class="index === 0 ? 'sm:col-span-2 sm:p-9' : ''"
              >
                <div class="flex items-start gap-4">
                  <div class="w-1 h-full min-h-[2rem] bg-primary-500 rounded-full flex-shrink-0 self-stretch"></div>
                  <div>
                    <h3 class="text-base font-semibold text-gray-900 leading-snug">{{ feature }}</h3>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Capabilities — dark section -->
          <section v-if="product.capabilities?.length" id="capabilities" class="pd-cap-section py-20 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
            <div class="absolute inset-0 circuit-bg opacity-10"></div>
            <div class="absolute inset-0 dot-grid opacity-20"></div>
            <div class="relative z-10">
            <span class="pd-eyebrow">{{ t('productDetail.sections.capabilities') }}</span>
            <h2 class="text-3xl md:text-4xl font-bold tracking-tight mb-4">{{ t('productDetail.capabilities') }}</h2>
            <p class="text-primary-100/80 text-lg max-w-2xl mb-12">{{ t('productDetail.capabilitiesDesc') }}</p>
            <div class="space-y-4">
              <div
                v-for="(cap, index) in product.capabilities"
                :key="index"
                class="pd-cap-card"
              >
                <div class="flex flex-col md:flex-row md:items-start gap-6">
                  <div class="text-primary-300/60 font-mono text-sm flex-shrink-0 w-8">{{ String(index + 1).padStart(2, '0') }}</div>
                  <div class="flex-1">
                    <h3 class="text-xl font-semibold text-white mb-3">{{ cap.title }}</h3>
                    <p v-if="cap.description" class="text-primary-100/70 leading-relaxed mb-5">{{ cap.description }}</p>
                    <div v-if="cap.items?.length" class="flex flex-wrap gap-2">
                      <span
                        v-for="(item, i) in cap.items"
                        :key="i"
                        class="px-3 py-1.5 text-xs font-medium bg-white/10 border border-white/15 rounded-md text-primary-100"
                      >
                        {{ item }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </section>

          <!-- Workflow -->
          <section v-if="product.workflow?.length" id="workflow" class="py-20 border-b border-gray-100">
            <span class="pd-eyebrow !text-primary-600">{{ t('productDetail.sections.workflow') }}</span>
            <h2 class="pd-section-title">{{ t('productDetail.workflow') }}</h2>
            <p class="pd-section-desc">{{ t('productDetail.workflowDesc') }}</p>
            <div class="relative mt-14 hidden md:block">
              <div class="absolute top-5 left-[8%] right-[8%] h-px bg-primary-200"></div>
              <div class="grid" :style="{ gridTemplateColumns: `repeat(${product.workflow.length}, 1fr)` }">
                <div v-for="step in product.workflow" :key="step.step" class="pd-workflow-step relative">
                  <div class="w-10 h-10 rounded-full border-2 border-primary-600 bg-white flex items-center justify-center text-sm font-bold text-primary-600 mb-4 z-10 relative">
                    {{ step.step }}
                  </div>
                  <h3 class="text-sm font-semibold text-gray-900 mb-2 px-2">{{ step.title }}</h3>
                  <p class="text-xs text-gray-500 leading-relaxed px-2">{{ step.description }}</p>
                </div>
              </div>
            </div>
            <div class="mt-10 md:hidden space-y-6">
              <div v-for="step in product.workflow" :key="step.step" class="flex gap-4">
                <div class="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">{{ step.step }}</div>
                <div>
                  <h3 class="font-semibold text-gray-900 mb-1">{{ step.title }}</h3>
                  <p class="text-sm text-gray-500 leading-relaxed">{{ step.description }}</p>
                </div>
              </div>
            </div>
          </section>

          <!-- Use cases -->
          <section v-if="product.useCases?.length" id="scenarios" class="py-20 border-b border-gray-100">
            <span class="pd-eyebrow !text-primary-600">{{ t('productDetail.sections.scenarios') }}</span>
            <h2 class="pd-section-title">{{ t('productDetail.applicationScenarios') }}</h2>
            <p class="pd-section-desc">{{ t('productDetail.scenariosDescription') }}</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12">
              <div v-for="(useCase, index) in product.useCases" :key="index" class="pd-usecase-card">
                <div class="flex items-center gap-3 mb-4">
                  <div class="w-9 h-9 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="getUseCaseIcon(useCase.icon)" />
                    </svg>
                  </div>
                  <h3 class="font-semibold text-gray-900">{{ useCase.title }}</h3>
                </div>
                <p class="text-gray-500 text-sm leading-relaxed">{{ useCase.description }}</p>
              </div>
            </div>
          </section>

          <!-- Advantages -->
          <section v-if="product.advantages?.length" id="advantages" class="py-20 border-b border-gray-100 bg-gray-50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
            <div class="max-w-4xl">
              <span class="pd-eyebrow !text-primary-600">{{ t('productDetail.sections.advantages') }}</span>
              <h2 class="pd-section-title">{{ t('productDetail.advantages') }}</h2>
              <p class="pd-section-desc">{{ t('productDetail.advantagesDesc') }}</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-px bg-primary-100 border border-gray-200 rounded-2xl overflow-hidden mt-12">
              <div v-for="(adv, index) in product.advantages" :key="index" class="bg-white p-8">
                <h3 class="font-semibold text-gray-900 mb-3">{{ adv.title }}</h3>
                <p class="text-gray-500 text-sm leading-relaxed">{{ adv.description }}</p>
              </div>
            </div>
          </section>

          <!-- Deliverables -->
          <section v-if="product.deliverables?.length || product.targetCustomers?.length" id="deliverables" class="py-20 border-b border-gray-100">
            <span class="pd-eyebrow !text-primary-600">{{ t('productDetail.sections.deliverables') }}</span>
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-4">
              <div v-if="product.deliverables?.length">
                <h2 class="text-2xl font-bold text-gray-900 mb-8">{{ t('productDetail.deliverables') }}</h2>
                <ul class="space-y-0 border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
                  <li v-for="(item, index) in product.deliverables" :key="index" class="flex items-center gap-4 px-5 py-4 bg-white hover:bg-gray-50 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-primary-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span class="text-gray-700 text-sm">{{ item }}</span>
                  </li>
                </ul>
              </div>
              <div v-if="product.targetCustomers?.length">
                <h2 class="text-2xl font-bold text-gray-900 mb-8">{{ t('productDetail.targetCustomers') }}</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    v-for="(customer, index) in product.targetCustomers"
                    :key="index"
                    class="px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 font-medium"
                  >
                    {{ customer }}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Specs -->
          <section v-if="product.specCategories?.length" id="specs" class="py-20 border-b border-gray-100">
            <span class="pd-eyebrow !text-primary-600">{{ t('productDetail.sections.specs') }}</span>
            <h2 class="pd-section-title">{{ t('productDetail.detailedSpecs') }}</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div v-for="(category, catIndex) in product.specCategories" :key="catIndex" class="border border-gray-200 rounded-2xl p-7">
                <h3 class="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-5 pb-4 border-b border-gray-100">{{ category.name }}</h3>
                <div>
                  <div v-for="(spec, specIndex) in category.items" :key="specIndex" class="pd-spec-row">
                    <span class="text-gray-500 text-sm">{{ spec.name }}</span>
                    <span class="font-medium text-gray-900 text-sm text-right ml-6">{{ spec.value }}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Gallery -->
          <section v-if="product.images.length > 1" id="gallery" class="py-20 border-b border-gray-100">
            <span class="pd-eyebrow !text-primary-600">{{ t('productDetail.sections.gallery') }}</span>
            <h2 class="pd-section-title">{{ t('productDetail.productShowcase') }}</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mt-12">
              <div
                v-for="(image, index) in product.images"
                :key="index"
                class="aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group ring-1 ring-gray-200"
                @click="openImageViewer(index)"
              >
                <img :src="image" :alt="`${product.title} - ${index + 1}`" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
            </div>
            <ImageViewer :images="product.images" :initial-index="currentImageIndex" :is-open="isImageViewerOpen" @close="closeImageViewer" />
          </section>

          <!-- Reviews -->
          <section v-if="product.reviews?.length" id="reviews" class="py-20 border-b border-gray-100">
            <span class="pd-eyebrow !text-primary-600">{{ t('productDetail.sections.reviews') }}</span>
            <div class="flex items-end justify-between mb-12 flex-wrap gap-4">
              <h2 class="pd-section-title">{{ t('productDetail.userReviews') }}</h2>
              <div class="flex items-baseline gap-2">
                <span class="text-4xl font-bold text-gray-900 tabular-nums">{{ product.rating }}</span>
                <span class="text-gray-400 text-sm">/ 5 · {{ t('productDetail.reviewCount', { n: product.reviewCount }) }}</span>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div v-for="review in product.reviews" :key="review.id" class="pd-quote py-2">
                <p class="text-gray-700 leading-relaxed mb-5 text-[15px]">"{{ review.content }}"</p>
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-xs font-semibold">
                    {{ review.userName.charAt(0) }}
                  </div>
                  <div>
                    <div class="text-sm font-semibold text-gray-900">{{ review.userName }}</div>
                    <div class="text-xs text-gray-400">{{ review.date }}</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- FAQ -->
          <section v-if="product.faqs?.length" id="faq" class="py-20">
            <span class="pd-eyebrow !text-primary-600">{{ t('productDetail.sections.faq') }}</span>
            <h2 class="pd-section-title mb-10">{{ t('productDetail.commonQuestions') }}</h2>
            <div class="space-y-3 max-w-3xl">
              <div
                v-for="(faq, index) in product.faqs"
                :key="index"
                class="pd-faq-item"
                :class="{ open: openFaqIndex === index }"
              >
                <button @click="toggleFaq(index)" class="w-full px-6 py-5 flex items-center justify-between text-left">
                  <span class="font-medium text-gray-900 pr-6 text-[15px]">{{ faq.question }}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-400 flex-shrink-0 transition-transform duration-200" :class="openFaqIndex === index ? 'rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div class="overflow-hidden transition-all duration-300" :class="openFaqIndex === index ? 'max-h-96' : 'max-h-0'">
                  <p class="px-6 pb-5 text-gray-500 text-sm leading-relaxed">{{ faq.answer }}</p>
                </div>
              </div>
            </div>
          </section>
        </main>

        <!-- Sticky sidebar -->
        <aside class="hidden xl:block">
          <div class="sticky top-20 py-8">
            <div class="pd-sidebar">
              <div class="p-6 border-b border-gray-100">
                <div class="text-xs text-gray-400 uppercase tracking-wider mb-2">{{ getCategoryName(product.categoryId) }}</div>
                <h3 class="font-bold text-gray-900 text-lg leading-snug mb-4">{{ product.title }}</h3>
                <div v-if="product.isFree" class="text-2xl font-bold text-gray-900">{{ t('productDetail.freeToUse') }}</div>
                <div v-else-if="product.price > 0" class="flex items-baseline gap-1">
                  <span class="text-2xl font-bold text-gray-900">¥{{ product.price }}</span>
                  <span class="text-gray-400 text-sm">{{ product.pricingModel }}</span>
                </div>
                <div v-else class="text-xl font-bold text-gray-900">{{ t('productDetail.customPricing') }}</div>
              </div>
              <div v-if="sidebarFeatures.length" class="p-6 border-b border-gray-100">
                <div class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">{{ t('productDetail.coreFeatures') }}</div>
                <ul class="space-y-2.5">
                  <li v-for="(f, i) in sidebarFeatures" :key="i" class="flex items-start gap-2 text-sm text-gray-600">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-primary-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                    {{ f }}
                  </li>
                </ul>
              </div>
              <div v-if="product.deliverables?.length" class="px-6 py-4 border-b border-gray-100 bg-gray-50">
                <div class="text-xs text-gray-400">{{ t('productDetail.includes') }}</div>
                <div class="text-sm font-semibold text-gray-700 mt-0.5">{{ product.deliverables.length }} {{ t('productDetail.sections.deliverables') }}</div>
              </div>
              <div class="p-6 space-y-3">
                <router-link to="/about" class="block w-full text-center px-4 py-3 bg-primary-600 text-white rounded-lg text-sm font-semibold hover:bg-primary-700 transition-colors">
                  {{ t('productDetail.contactSales') }}
                </router-link>
                <a
                  v-if="hasDemoUrl"
                  :href="product.demoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="block w-full text-center px-4 py-3 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  {{ product.isFree ? t('productDetail.tryNow') : t('productDetail.viewDemo') }}
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>

    <!-- Related -->
    <section class="border-t border-gray-200 bg-gray-50 py-20">
      <div class="container-custom">
        <h2 class="text-2xl font-bold text-gray-900 mb-2">{{ t('productDetail.relatedProductsTitle') }}</h2>
        <p class="text-gray-500 mb-10">{{ t('productDetail.relatedProductsDesc') }}</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="relatedProduct in relatedProducts"
            :key="relatedProduct.id"
            class="bg-white border border-gray-200 rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg hover:border-gray-300 transition-all group"
            @click="handleProductClick(relatedProduct.id)"
          >
            <div class="h-44 overflow-hidden">
              <img :src="relatedProduct.image" :alt="relatedProduct.title" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div class="p-6">
              <div class="text-xs text-gray-400 uppercase tracking-wider mb-2">{{ getCategoryName(relatedProduct.categoryId) }}</div>
              <h3 class="font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">{{ relatedProduct.title }}</h3>
              <p class="text-gray-500 text-sm line-clamp-2">{{ relatedProduct.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="pd-cta py-24">
      <div class="absolute inset-0 circuit-bg opacity-10"></div>
      <div class="absolute inset-0 dot-grid opacity-10"></div>
      <div class="container-custom relative z-10 text-center">
        <h2 class="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">{{ t('productDetail.needCustomSolution') }}</h2>
        <p class="text-white/80 text-lg max-w-xl mx-auto mb-10">{{ t('productDetail.customSolutionDesc') }}</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link to="/about" class="inline-flex items-center justify-center px-8 py-3.5 bg-white text-primary-600 rounded-lg font-semibold text-sm hover:bg-gray-100 transition-colors shadow-lg">
            {{ t('productDetail.consultNow') }}
          </router-link>
          <router-link to="/products" class="inline-flex items-center justify-center px-8 py-3.5 border border-white/30 text-white/90 rounded-lg font-medium text-sm hover:bg-white/10 transition-colors">
            {{ t('productDetail.backToProducts') }}
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import ImageViewer from '@/components/ImageViewer.vue'
import { getProductById, getRelatedProducts as fetchRelatedProducts } from '@/services/productService'

const { t, locale } = useI18n()
const route = useRoute()
const router = useRouter()

const emptyProduct = {
  id: '', title: '', categoryId: '', shortDescription: '', detailedDescription: '',
  description: '', image: '', images: [], isFree: false, price: 0, pricingModel: '',
  rating: 0, reviewCount: 0, demoUrl: '#', features: [], specs: {}, specCategories: [],
  useCases: [], reviews: [], faqs: [], capabilities: [], workflow: [],
  deliverables: [], targetCustomers: [], advantages: [], htmlContent: ''
}

const product = ref({ ...emptyProduct })
const activeImageIndex = ref(0)
const activeSection = ref('overview')
const openFaqIndex = ref(0)
const isImageViewerOpen = ref(false)
const currentImageIndex = ref(0)

const activeImage = computed(() => product.value.images[activeImageIndex.value] || product.value.image)
const hasDemoUrl = computed(() => product.value.demoUrl && product.value.demoUrl !== '#')
const sidebarFeatures = computed(() => product.value.features?.slice(0, 5) || [])

const heroMetrics = computed(() => {
  const specs = product.value.specs || {}
  const specEntries = Object.entries(specs)
  const metrics = [
    { value: product.value.features?.length || '—', label: t('productDetail.metricCapabilities') },
    { value: product.value.rating || '—', label: t('productDetail.metricRating') },
    { value: product.value.isFree ? t('productDetail.freeToUse') : product.value.price > 0 ? `¥${product.value.price}` : t('productDetail.customPricing'), label: t('productDetail.metricService') }
  ]
  if (specEntries.length > 0) {
    metrics.splice(1, 0, { value: specEntries[0][1], label: specEntries[0][0] })
  }
  return metrics.slice(0, 4)
})

const sectionDefs = [
  { id: 'overview', label: 'productDetail.sections.overview', check: () => true },
  { id: 'features', label: 'productDetail.sections.features', check: () => product.value.features?.length },
  { id: 'capabilities', label: 'productDetail.sections.capabilities', check: () => product.value.capabilities?.length },
  { id: 'workflow', label: 'productDetail.sections.workflow', check: () => product.value.workflow?.length },
  { id: 'scenarios', label: 'productDetail.sections.scenarios', check: () => product.value.useCases?.length },
  { id: 'advantages', label: 'productDetail.sections.advantages', check: () => product.value.advantages?.length },
  { id: 'deliverables', label: 'productDetail.sections.deliverables', check: () => product.value.deliverables?.length || product.value.targetCustomers?.length },
  { id: 'specs', label: 'productDetail.sections.specs', check: () => product.value.specCategories?.length },
  { id: 'gallery', label: 'productDetail.sections.gallery', check: () => product.value.images?.length > 1 },
  { id: 'reviews', label: 'productDetail.sections.reviews', check: () => product.value.reviews?.length },
  { id: 'faq', label: 'productDetail.sections.faq', check: () => product.value.faqs?.length }
]

const visibleSections = computed(() => sectionDefs.filter(s => s.check()))

const relatedProducts = computed(() => {
  const currentLocale = locale.value === 'en' ? 'en' : 'zh-CN'
  return fetchRelatedProducts(product.value.id, currentLocale, 3)
})

const useCaseIcons = {
  check: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  document: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  business: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
  finance: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  marketing: 'M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z',
  template: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z',
  card: 'M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2',
  briefcase: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  default: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2'
}

const getUseCaseIcon = (icon) => useCaseIcons[icon] || useCaseIcons.default

const updatePageMeta = () => {
  const title = `${product.value.title} - leepm`
  const description = product.value.description || product.value.shortDescription
  document.title = title

  const metaValues = [
    ['meta[name="description"]', description],
    ['meta[property="og:title"]', title],
    ['meta[property="og:description"]', description],
    ['meta[name="twitter:title"]', title],
    ['meta[name="twitter:description"]', description]
  ]
  metaValues.forEach(([selector, content]) => {
    document.querySelector(selector)?.setAttribute('content', content)
  })
}

const fetchProductData = (productId) => {
  const currentLocale = locale.value === 'en' ? 'en' : 'zh-CN'
  const productData = getProductById(productId, currentLocale)
  if (productData) {
    product.value = productData
    activeImageIndex.value = 0
    openFaqIndex.value = 0
    updateStructuredData()
    nextTick(updatePageMeta)
  } else {
    router.push('/products')
  }
}

const scrollToSection = (sectionId) => {
  activeSection.value = sectionId
  const el = document.getElementById(sectionId)
  if (el) {
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 56, behavior: 'smooth' })
  }
}

const handleScroll = () => {
  for (const section of [...visibleSections.value].reverse()) {
    const el = document.getElementById(section.id)
    if (el && el.getBoundingClientRect().top <= 100) {
      activeSection.value = section.id
      break
    }
  }
}

const toggleFaq = (index) => { openFaqIndex.value = openFaqIndex.value === index ? -1 : index }
const openImageViewer = (index) => { currentImageIndex.value = index; isImageViewerOpen.value = true; document.body.classList.add('overflow-hidden') }
const closeImageViewer = () => { isImageViewerOpen.value = false; document.body.classList.remove('overflow-hidden') }
const handleProductClick = (id) => { if (id !== product.value.id) router.push(`/products/${id}`) }
const getCategoryName = (categoryId) => t(`products.filter.categories.${categoryId}`)

const updateStructuredData = () => {
  document.querySelectorAll('script[data-structured-data]').forEach(s => s.remove())
  const schemas = [
    { '@context': 'https://schema.org', '@type': 'Product', name: product.value.title, description: product.value.description, image: product.value.image, url: `https://leepm.com/products/${product.value.id}`, brand: { '@type': 'Organization', name: t('common.appName') }, offers: { '@type': 'Offer', price: product.value.isFree ? '0' : product.value.price, priceCurrency: 'CNY', availability: 'https://schema.org/InStock', url: `https://leepm.com/products/${product.value.id}` } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('nav.home'), item: 'https://leepm.com/' },
      { '@type': 'ListItem', position: 2, name: t('nav.products'), item: 'https://leepm.com/products' },
      { '@type': 'ListItem', position: 3, name: product.value.title, item: `https://leepm.com/products/${product.value.id}` }
    ]}
  ]
  schemas.forEach((schema, i) => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(schema)
    script.setAttribute('data-structured-data', i === 0 ? 'product' : 'breadcrumb')
    document.head.appendChild(script)
  })
}

watch(() => route.params.id, (newId, oldId) => {
  if (newId && newId !== oldId) { fetchProductData(newId); window.scrollTo({ top: 0 }) }
}, { immediate: true })

watch(locale, () => { if (route.params.id) fetchProductData(route.params.id) })

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  if (!route.params.id) router.push('/products')
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.body.classList.remove('overflow-hidden')
})
</script>

<style scoped>
.hide-scrollbar::-webkit-scrollbar { display: none; }
.hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
</style>
