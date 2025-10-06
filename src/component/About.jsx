import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import Navbar from './Navbar';
import Footer from './Footer';

const { width } = Dimensions.get('window');

const SellPage = () => {
  const updates = [
    {
      id: '1',
      date: '25th Sep 2024',
      title: 'Our latest development projects by more efficie.',
      description:
        'Web development services include everything related to the creation and maintenance of a website. They range from simple static web pages to complex web applications, e-commerce sites, and enterprise-level platforms.',
      author: 'Robert Haven',
    },
    {
      id: '2',
      date: '1st Jan 2023',
      title: 'Choosing the Right Web Development Partner.',
      description:
        'Web development services include everything related to the creation and maintenance of a website. They range from simple static web pages to complex web applications, e-commerce sites, and enterprise-level platforms.',
      author: 'Robert Haven',
    },
    {
      id: '3',
      date: '31st Oct 2022',
      title: 'A Commitment to Service and Integrity.',
      description:
        'Web development services include everything related to the creation and maintenance of a website. They range from simple static web pages to complex web applications, e-commerce sites, and enterprise-level platforms.',
      author: 'Robert Haven',
    },
    {
      id: '4',
      date: '20th Feb 2021',
      title: 'Empowering Clients Through Expertise.',
      description:
        'Web development services include everything related to the creation and maintenance of a website. They range from simple static web pages to complex web applications, e-commerce sites, and enterprise-level platforms.',
      author: 'Robert Haven',
    },
  ];

  // Render breadcrumb item
  const renderBreadcrumbItem = (text, isLink, isLast) => (
    <View style={styles.breadcrumbItem}>
      {isLink ? (
        <TouchableOpacity onPress={() => console.log(`Navigate to ${text}`)}>
          <Text style={styles.breadcrumbLink}>{text}</Text>
        </TouchableOpacity>
      ) : (
        <Text style={styles.breadcrumbText}>{text}</Text>
      )}
      {!isLast && <Text style={styles.breadcrumbSeparator}> / </Text>}
    </View>
  );

  // Render blog/update item
  const renderUpdateItem = ({ item }) => (
    <View
      style={[
        styles.updateItem,
        width > 600 ? styles.updateItemLarge : styles.updateItemSmall,
      ]}
    >
      <Text style={styles.updateDate}>{item.date}</Text>
      <View style={styles.updateContent}>
        <TouchableOpacity onPress={() => console.log(`Navigate to ${item.title}`)}>
          <Text style={styles.updateTitle}>{item.title}</Text>
        </TouchableOpacity>
        <Text style={styles.updateDescription}>{item.description}</Text>
        <Text style={styles.updateAuthor}>
          By: <Text style={styles.updateAuthorName}>{item.author}</Text>
        </Text>
      </View>
    </View>
  );

  // FlatList Header (Navbar + Breadcrumb + Title)
  const renderHeader = () => (
    <View>
      <Navbar />
      <View style={styles.breadcrumbSection}>
        <View style={styles.breadcrumbContainer}>
          <View style={styles.breadcrumb}>
            {renderBreadcrumbItem('Home', true, false)}
            {renderBreadcrumbItem('Pages', true, false)}
            {renderBreadcrumbItem('About', false, true)}
          </View>
          <Text style={styles.sectionTitle}>About Us</Text>
        </View>
      </View>
    </View>
  );

  // FlatList Footer (Footer component)
  const renderFooter = () => <Footer />;

  return (
    <FlatList
      data={updates}
      renderItem={renderUpdateItem}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={renderHeader}
      ListFooterComponent={renderFooter}
      contentContainerStyle={styles.updateListContainer}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  updateListContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
  },
  // Breadcrumb Section
  breadcrumbSection: {
    backgroundColor: '#f3f4f6',
    paddingVertical: 20,
  },
  breadcrumbContainer: {
    maxWidth: 1152,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 16,
  },
  breadcrumb: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginBottom: 12,
  },
  breadcrumbItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  breadcrumbLink: {
    fontSize: 14,
    color: '#4b5563',
    textDecorationLine: 'underline',
  },
  breadcrumbText: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
  },
  breadcrumbSeparator: {
    fontSize: 14,
    color: '#4b5563',
    marginHorizontal: 8,
  },
  sectionTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#111827',
  },
  // Update Item
  updateItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    paddingBottom: 24,
    marginBottom: 24,
  },
  updateItemLarge: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  updateItemSmall: {
    flexDirection: 'column',
  },
  updateDate: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '600',
    marginBottom: 8,
    width: width > 600 ? '25%' : '100%',
  },
  updateContent: {
    width: width > 600 ? '75%' : '100%',
  },
  updateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  updateDescription: {
    fontSize: 16,
    color: '#4b5563',
    marginBottom: 8,
    lineHeight: 24,
  },
  updateAuthor: {
    fontSize: 14,
    color: '#6b7280',
  },
  updateAuthorName: {
    fontWeight: '500',
  },
});

export default SellPage;
