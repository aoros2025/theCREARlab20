'use client';
import { useState } from 'react';

export default function AndreaPage() {
  const [isSpanish, setIsSpanish] = useState(false);

  return (
    <main className="px-6 py-20 max-w-5xl mx-auto text-gray-800">
      {/* ===== Language Toggle ===== */}
      <div className="flex justify-end mb-8">
        <button
          onClick={() => setIsSpanish(!isSpanish)}
          className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition"
        >
          {isSpanish ? 'English' : 'Español'}
        </button>
      </div>

      {/* ===== Title and Intro ===== */}
      <h1 className="text-4xl font-bold text-center mb-4">
        Andrea S. Medrano, Ph.D.
      </h1>
      <p className="text-center text-gray-600 mb-12">
        {isSpanish
          ? 'Directora del Laboratorio CREAR · Profesora Asistente, Universidad de Pittsburgh'
          : 'Director of the CREAR Lab · Assistant Professor, University of Pittsburgh'}
      </p>

      {/* ===== Image and Bio ===== */}
      <section className="grid md:grid-cols-2 gap-10 items-start mb-16">
        <div className="flex justify-center">
          <img
            src="/images/andrea-medrano.jpeg"
            alt="Andrea S. Medrano"
            className="rounded-xl shadow-md w-72 h-auto object-cover"
          />
        </div>

        <div className="text-[15px] leading-relaxed">
          <p className="mb-4">
            {isSpanish
              ? '¡Bienvenidos! Soy la Dra. Medrano, psicóloga del desarrollo comprometida con examinar cómo jóvenes y mujeres expuestas a la violencia comprenden, sobreviven y resisten el trauma en su vida diaria. Dirijo el Laboratorio CREAR y soy Profesora Asistente en el programa de Psicología del Desarrollo en la Universidad de Pittsburgh, con afiliación en Psicología Clínica.'
              : 'Welcome! I’m Dr. Medrano, a developmental psychologist committed to examining how youth and women exposed to violence make sense of, survive, and resist trauma in their daily lives. I serve as Director of the CREAR Lab and Assistant Professor in the Developmental Psychology Program at the University of Pittsburgh, with an affiliation in Clinical Psychology.'}
          </p>

          <p className="mb-4">
            {isSpanish
              ? 'Obtuve mi Ph.D. en Trabajo Social y Psicología del Desarrollo de la Universidad de Michigan, donde también completé una Maestría en Psicología y una Maestría en Trabajo Social. Mi licenciatura en Psicología (con una especialización en Psicología Aplicada) la recibí de la Universidad de California, Santa Bárbara.'
              : 'I earned my Ph.D. in Social Work and Developmental Psychology from the University of Michigan, where I also completed an MS in Psychology and an MSW. I received my BA in Psychology with a minor in Applied Psychology from the University of California, Santa Barbara.'}
          </p>

          <p>
            {isSpanish
              ? 'Mi investigación se centra en la polivictimización, la violencia de género y las desigualdades estructurales, con énfasis en procesos de resiliencia como el familismo, la esperanza, la religiosidad y la persistencia educativa. Dirijo estudios internacionales y comunitarios en Honduras, México, Puerto Rico, Nicaragua y Estados Unidos, utilizando métodos mixtos para garantizar que las voces y los datos informen nuestro trabajo.'
              : 'My research focuses on poly-victimization, gender-based violence, and structural forms of inequality, emphasizing resilience processes such as familismo, hope, religiosity, and educational persistence. I lead international, community-engaged studies across Honduras, Mexico, Puerto Rico, Nicaragua, and the U.S., using mixed methods to ensure that voices and data inform our work.'}
          </p>
        </div>
      </section>

      {/* ===== Research Overview ===== */}
      <section className="mb-20">
        <h2 className="text-2xl font-semibold mb-4">
          {isSpanish ? 'Líneas de Investigación' : 'Research Overview'}
        </h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          {isSpanish
            ? 'Mi programa de investigación examina cómo la violencia y la adversidad estructural influyen en el funcionamiento académico y psicológico a lo largo del ciclo vital, con un enfoque particular en jóvenes y familias latinas. Mi trabajo identifica factores protectores a nivel individual, familiar, vecinal y cultural que promueven la resiliencia y el bienestar en contextos de riesgo.'
            : 'My research examines how violence and structural adversity shape academic and psychological functioning across the lifespan, with a particular focus on Latinx youth and families. My work identifies protective factors at the individual, family, neighborhood, and cultural levels that promote resilience and well-being in high-risk contexts.'}
        </p>

        <ul className="list-disc list-inside text-gray-700 leading-relaxed space-y-2">
          <li>
            {isSpanish
              ? 'Utilizo métodos mixtos —cuantitativos, cualitativos y longitudinales— para capturar tanto las tendencias medibles como las experiencias vividas.'
              : 'I employ mixed methods —quantitative, qualitative, and longitudinal— to capture both measurable trends and lived experiences.'}
          </li>
          <li>
            {isSpanish
              ? 'Mi investigación está guiada por un marco de resiliencia y una perspectiva basada en fortalezas.'
              : 'My work is guided by a resilience framework and a strengths-based perspective.'}
          </li>
          <li>
            {isSpanish
              ? 'El objetivo final es informar políticas equitativas y prácticas culturalmente relevantes.'
              : 'The ultimate goal is to inform equitable policy and culturally relevant practice.'}
          </li>
        </ul>
      </section>

      {/* ===== International Projects ===== */}
      <section className="mb-20">
        <h2 className="text-2xl font-semibold mb-6">
          {isSpanish
            ? 'Proyectos Internacionales'
            : 'International Research Projects'}
        </h2>
        <ul className="space-y-5 text-gray-700 text-[15px] leading-relaxed">
          <li>
            <strong>Honduras – HAVE HOPE</strong>:{' '}
            {isSpanish
              ? 'Se centra en la violencia de género y el crecimiento postraumático entre mujeres y jóvenes hondureñas.'
              : 'Focuses on gender-based violence and post-traumatic growth among Honduran women and youth.'}
          </li>
          <li>
            <strong>
              Mexico – Fortaleza Mexicana, MAPI Study, Proyecto VENCER
            </strong>
            :{' '}
            {isSpanish
              ? 'Explora la socialización académica, la violencia comunitaria, el acoso sexual y la salud mental rural y urbana.'
              : 'Explores academic socialization, community violence, sexual harassment, and rural and urban mental health.'}
          </li>
          <li>
            <strong>Puerto Rico – STAR*PR & PRIDE</strong>:{' '}
            {isSpanish
              ? 'Examina la recuperación y el desarrollo identitario en adultos jóvenes en contextos de violencia interpersonal y estructural.'
              : 'Examines recovery and identity development among emerging adults exposed to interpersonal and structural violence.'}
          </li>
          <li>
            <strong>Nicaragua – Proyecto en desarrollo</strong>:{' '}
            {isSpanish
              ? 'Centra el empoderamiento de mujeres afrodescendientes e indígenas después de experiencias de violencia de género.'
              : 'Centers Afro-descendant and Indigenous women’s empowerment in the aftermath of gender-based violence.'}
          </li>
          <li>
            <strong>United States – Urban Contexts</strong>:{' '}
            {isSpanish
              ? 'Investiga la violencia comunitaria, el acoso sexual y la pertenencia escolar entre adolescentes latinos en entornos urbanos.'
              : 'Investigates community violence, sexual harassment, and school belonging among Latinx adolescents in urban settings.'}
          </li>
        </ul>
      </section>

      {/* ===== Publications ===== */}
      <section className="mt-16">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Selected Publications
        </h2>
        <div className="space-y-6 text-gray-700">
          <p>
            Medrano, A. S., & Ceballo, R. (2025). Structural and symbolic
            violence in Mexican youth’s help-seeking narratives.{' '}
            <i>Psychology of Violence.</i>{' '}
            <a
              href="https://doi.org/10.1037/vio0000604"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              https://doi.org/10.1037/vio0000604{' '}
              <span className="ml-1">🔗</span>
            </a>
          </p>
          <p>
            Davila, S. A., Martinez, A., & Medrano, A. S. (2025). Navigating
            familial and economic stressors: Examining resilience and cohesion
            as protective factors for rural Mexican adolescents.{' '}
            <i>Cultural Diversity & Ethnic Minority Psychology.</i>{' '}
            <a
              href="https://doi.org/10.1037/cdp0000754"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              https://doi.org/10.1037/cdp0000754{' '}
              <span className="ml-1">🔗</span>
            </a>
          </p>
          <p>
            Sabina, C., Medrano, A. S., Hightower, J., & De la Rosa, M. (2025).
            Culturally adapted interventions with Latino families experiencing
            IPV: A systematic review. <i>Trauma, Violence, & Abuse.</i>{' '}
            <a
              href="https://doi.org/10.1177/152481358204283481032049130795375"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              https://doi.org/10.1177/152481358204283481032049130795375{' '}
              <span className="ml-1">🔗</span>
            </a>
          </p>
          <p>
            Medrano, A. S., Davila, S. A., Labrousse, D., Adame Montelongo, E.
            S., & Williams, E.-D. G. (2025). Disentangling machismo and
            caballerismo: Mental health help-seeking in rural Mexico.{' '}
            <i>Journal of Rural Mental Health.</i>{' '}
            <a
              href="https://doi.org/10.1037/rmh0000291"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              https://doi.org/10.1037/rmh0000291{' '}
              <span className="ml-1">🔗</span>
            </a>
          </p>
          <p>
            Garcia, C., Medrano, A. S., & Woods, K. (2024). Racism, mental
            health, and sense of belonging in Latino college students: A
            longitudinal study. <i>Journal of American College Health.</i>{' '}
            <a
              href="https://doi.org/10.1080/07448481.2024.2428408"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              https://doi.org/10.1080/07448481.2024.2428408{' '}
              <span className="ml-1">🔗</span>
            </a>
          </p>
          <p>
            Kia-Keating, M., Medrano, A. S., & Cummings, J. (2024). Culturally
            grounded prevention science: Intervening on trauma and violence with
            Latinx adolescents.{' '}
            <i>Journal of Prevention and Health Promotion.</i>{' '}
            <a
              href="https://doi.org/10.1177/26320770241246672"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              https://doi.org/10.1177/26320770241246672{' '}
              <span className="ml-1">🔗</span>
            </a>
          </p>
          <p>
            Mora, A. S., Gutiérrez, L. M., & Ceballo, R. (2024). The role of
            parent–adolescent communication among youth exposed to neighborhood
            violence in rural Mexico. <i>Families in Society,</i> 1–18.{` `}
            <a
              href="https://doi.org/10.1177/10443894231222942"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              https://doi.org/10.1177/10443894231222942{' '}
              <span className="ml-1">🔗</span>
            </a>
          </p>
          <p>
            Krings, A., Mora, A. S., Bess, K. D., & Gutierrez, L. M. (in press).
            From structural oppression to structural change: A critical
            participatory action research approach to social work education.{' '}
            <i>Journal of Social Work Education.</i>{' '}
            <a
              href="https://doi.org/10.1080/10437797.2023.2279789"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              https://doi.org/10.1080/10437797.2023.2279789{' '}
              <span className="ml-1">🔗</span>
            </a>
          </p>
          <p>
            Mora, A. S., LoDuca, A., & Ceballo, R. (2023). Mapping the
            neighborhood: Youth exposure to violence, community support, and
            mental health in rural Mexico.{' '}
            <i>Journal of Youth and Adolescence.</i>{' '}
            <a
              href="https://doi.org/10.1007/s10964-023-01812-8"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              https://doi.org/10.1007/s10964-023-01812-8{' '}
              <span className="ml-1">🔗</span>
            </a>
          </p>
          <p>
            Mora, A. S., Medina, L., Gutierrez, L., & Ceballo, R. (2023).
            Examining familismo and adolescent violence exposure across three
            generations of Mexican women. <i>Journal of Latinx Psychology.</i>{' '}
            <a
              href="https://doi.org/10.1037/lat0000234"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              https://doi.org/10.1037/lat0000234{' '}
              <span className="ml-1">🔗</span>
            </a>
          </p>
          <p>
            Mora, A. S., Perez, M., Gutierrez, L., & Hernandez, M. (2022). The
            importance of trauma-informed training: A mixed methods evaluation
            with MSW students. <i>Social Work Education.</i>{' '}
            <a
              href="https://doi.org/10.1080/02615479.2022.2130233"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              https://doi.org/10.1080/02615479.2022.2130233{' '}
              <span className="ml-1">🔗</span>
            </a>
          </p>
          <p>
            Ceballo, R., Mora, A. S., & Gutierrez, L. (2022). Toward a
            cultural-developmental approach to trauma.{' '}
            <i>Child Development Perspectives.</i>{' '}
            <a
              href="https://doi.org/10.1111/cdep.12448"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              https://doi.org/10.1111/cdep.12448{' '}
              <span className="ml-1">🔗</span>
            </a>
          </p>
          <p>
            Mora, A. S., Ceballo, R., & Cranford, A. (2022). “They didn’t
            believe me”: Structural constraints to help-seeking for sexual
            assault in rural Mexico.{' '}
            <i>American Journal of Community Psychology.</i>{' '}
            <a
              href="https://doi.org/10.1002/ajcp.12556"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              https://doi.org/10.1002/ajcp.12556{' '}
              <span className="ml-1">🔗</span>
            </a>
          </p>
          <p>
            Ortega, A., Olawale, M., & Mora, A. S. (2022). Community-based
            groups for survivors of sexual violence: A qualitative analysis of
            needs and opportunities in rural Mexico.{' '}
            <i>Social Work with Groups.</i>{' '}
            <a
              href="https://doi.org/10.1080/01609513.2022.2113247"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              https://doi.org/10.1080/01609513.2022.2113247{' '}
              <span className="ml-1">🔗</span>
            </a>
          </p>
          <p>
            Gutierrez, L., Mora, A. S., Hernandez, R., & Chavez, E. (2019).
            Mobilizing student voices: A Latinx undergraduate research training
            model. <i>Currents.</i>{' '}
            <a
              href="http://dx.doi.org/10.3998/currents.17387731.0001.105"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              http://dx.doi.org/10.3998/currents.17387731.0001.105{' '}
              <span className="ml-1">🔗</span>
            </a>
          </p>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="mt-16 text-center text-gray-500 text-sm">
        <p>
          {isSpanish
            ? 'Resiliencia en la investigación. Fortaleza en la comunidad.'
            : 'Resilience in Research. Strength in Community.'}
        </p>
      </footer>
    </main>
  );
}
